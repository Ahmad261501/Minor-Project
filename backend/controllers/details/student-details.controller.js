const mongoose = require("mongoose");
const studentDetails = require("../../models/details/student-details.model");
const resetToken = require("../../models/reset-password.model");
const bcrypt = require("bcryptjs");
const ApiResponse = require("../../utils/ApiResponse");
const jwt = require("jsonwebtoken");
const sendResetMail = require("../../utils/SendMail");

const loginStudentController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await studentDetails.findOne({ email });

    if (!user) {
      return ApiResponse.notFound("User not found").send(res);
    }

    if (user.status !== "approved") {
      return ApiResponse.unauthorized("Account not approved yet").send(res);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return ApiResponse.unauthorized("Invalid password").send(res);
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return ApiResponse.success({ token }, "Login successful").send(res);
  } catch (error) {
    console.error("Login Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const getAllDetailsController = async (req, res) => {
  try {
    const users = await studentDetails
      .find()
      .select("-__v -password")
      .populate("branchId");

    if (!users || users.length === 0) {
      return ApiResponse.notFound("No Student Found").send(res);
    }

    return ApiResponse.success(users, "Student Details Found!").send(res);
  } catch (error) {
    console.error("Get Details Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const registerStudentController = async (req, res) => {
  try {
    const profile = req.file.filename;

    const enrollmentNo = "E" + Math.floor(10000000000000 + Math.random() * 90000000000000);
    const email = `${enrollmentNo}@gmail.com`;

    const user = await studentDetails.create({
      ...req.body,
      profile,
      password: "student123",
      email,
      enrollmentNo,
    });

    const sanitizedUser = await studentDetails
      .findById(user._id)
      .select("-__v -password");

    return ApiResponse.created(sanitizedUser, "Student Details Added!").send(
      res
    );
  } catch (error) {
    console.error("Add Details Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const selfRegisterStudentController = async (req, res) => {
  try {
    const { email, password, firstName, lastName, middleName, branchId, ...otherData } = req.body;

    // Check if email is valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return ApiResponse.badRequest("Invalid email format").send(res);
    }

    // Check if email already exists
    const existingUser = await studentDetails.findOne({ email });
    if (existingUser) {
      return ApiResponse.badRequest("Email already registered").send(res);
    }

    // Check required fields
    if (!firstName || !lastName || !password) {
      return ApiResponse.badRequest("First name, last name, and password are required").send(res);
    }

    if (!middleName || middleName.trim() === "") {
      return ApiResponse.badRequest("Middle name is required").send(res);
    }

    if (!branchId || branchId.trim() === "") {
      return ApiResponse.badRequest("Branch is required").send(res);
    }

    // Generate enrollment number with E prefix
    const enrollmentNo = "E" + Math.floor(10000000000000 + Math.random() * 90000000000000);

    // For self-registration, set status to pending
    const user = await studentDetails.create({
      ...otherData,
      firstName,
      middleName,
      lastName,
      email,
      password,
      branchId,
      enrollmentNo,
      status: "pending",
    });

    const sanitizedUser = await studentDetails
      .findById(user._id)
      .select("-__v -password");

    return ApiResponse.created(sanitizedUser, "Registration request submitted. Please wait for admin approval.").send(res);
  } catch (error) {
    console.error("Self Register Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const getMyDetailsController = async (req, res) => {
  try {
    const user = await studentDetails
      .findById(req.userId)
      .select("-password -__v")
      .populate("branchId");

    if (!user) {
      return ApiResponse.notFound("User not found").send(res);
    }

    return ApiResponse.success(user, "My Details Found!").send(res);
  } catch (error) {
    console.error("Get My Details Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const updateDetailsController = async (req, res) => {
  try {
    if (!req.params.id) {
      return ApiResponse.badRequest("Student ID is required").send(res);
    }

    const updateData = { ...req.body };
    const { email, phone, password, enrollmentNo } = updateData;

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return ApiResponse.badRequest("Invalid email format").send(res);
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      return ApiResponse.badRequest("Phone number must be 10 digits").send(res);
    }

    if (password && password.length < 8) {
      return ApiResponse.badRequest(
        "Password must be at least 8 characters long"
      ).send(res);
    }

    if (phone) {
      const existingStudent = await studentDetails.findOne({
        _id: { $ne: req.params.id },
        phone: phone,
      });

      if (existingStudent) {
        return ApiResponse.conflict("Phone number already in use").send(res);
      }
    }

    if (email) {
      const existingStudent = await studentDetails.findOne({
        _id: { $ne: req.params.id },
        email: email,
      });

      if (existingStudent) {
        return ApiResponse.conflict("Email already in use").send(res);
      }
    }

    if (enrollmentNo) {
      const existingStudent = await studentDetails.findOne({
        _id: { $ne: req.params.id },
        enrollmentNo: enrollmentNo,
      });

      if (existingStudent) {
        return ApiResponse.conflict("Enrollment number already in use").send(
          res
        );
      }
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    if (req.file) {
      updateData.profile = req.file.filename;
    }

    if (updateData.dob) {
      updateData.dob = new Date(updateData.dob);
    }
    if (updateData.joiningDate) {
      updateData.joiningDate = new Date(updateData.joiningDate);
    }

    const updatedUser = await studentDetails
      .findByIdAndUpdate(req.params.id, updateData, { new: true })
      .select("-__v -password");

    if (!updatedUser) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    return ApiResponse.success(updatedUser, "Updated Successfully!").send(res);
  } catch (error) {
    console.error("Update Details Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const approveStudentController = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await studentDetails.findById(id);
    if (!user) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    if (user.status !== "pending") {
      return ApiResponse.badRequest("Student is not pending approval").send(res);
    }

    // Generate enrollment number with E prefix for approved student if not already set
    const enrollmentNo = user.enrollmentNo || ("E" + Math.floor(10000000000000 + Math.random() * 90000000000000));

    const updatedUser = await studentDetails.findByIdAndUpdate(
      id,
      { status: "approved", enrollmentNo },
      { new: true }
    ).select("-__v -password");

    return ApiResponse.success(updatedUser, "Student approved successfully").send(res);
  } catch (error) {
    console.error("Approve Student Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const rejectStudentController = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await studentDetails.findById(id);
    if (!user) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    if (user.status !== "pending") {
      return ApiResponse.badRequest("Student is not pending approval").send(res);
    }

    const updatedUser = await studentDetails.findByIdAndUpdate(
      id,
      { status: "rejected" },
      { new: true }
    ).select("-__v -password");

    return ApiResponse.success(updatedUser, "Student rejected").send(res);
  } catch (error) {
    console.error("Reject Student Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const getPendingStudentsController = async (req, res) => {
  try {
    const users = await studentDetails
      .find({ status: "pending" })
      .select("-__v -password")
      .populate("branchId");

    return ApiResponse.success(users, "Pending students found").send(res);
  } catch (error) {
    console.error("Get Pending Students Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const deleteDetailsController = async (req, res) => {
  try {
    if (!req.params.id) {
      return ApiResponse.badRequest("Student ID is required").send(res);
    }

    const user = await studentDetails.findById(req.params.id);

    if (!user) {
      return ApiResponse.notFound("No Student Found").send(res);
    }

    await studentDetails.findByIdAndDelete(req.params.id);

    return ApiResponse.success(null, "Deleted Successfully!").send(res);
  } catch (error) {
    console.error("Delete Details Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const sendForgetPasswordEmail = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return ApiResponse.badRequest("Email is required").send(res);
    }

    const user = await studentDetails.findOne({ email });

    if (!user) {
      return ApiResponse.notFound("No Student Found").send(res);
    }
    const resetTkn = jwt.sign(
      {
        _id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "10m",
      }
    );

    await resetToken.deleteMany({
      type: "StudentDetails",
      userId: user._id,
    });

    const resetId = await resetToken.create({
      resetToken: resetTkn,
      type: "StudentDetails",
      userId: user._id,
    });

    await sendResetMail(user.email, resetId._id, "student");

    return ApiResponse.success(null, "Reset Mail Send Successful").send(res);
  } catch (error) {
    console.error("Send Reset Mail Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const updatePasswordHandler = async (req, res) => {
  try {
    const { resetId } = req.params;
    const { password } = req.body;
    if (!resetId || !password) {
      return ApiResponse.badRequest("Password and ResetId is Required").send(
        res
      );
    }

    const resetTkn = await resetToken.findById(resetId);

    if (!resetTkn) {
      return ApiResponse.notFound("No Reset Request Found").send(res);
    }

    const verifyToken = await jwt.verify(
      resetTkn.resetToken,
      process.env.JWT_SECRET
    );

    if (!verifyToken) {
      return ApiResponse.notFound("Token Expired").send(res);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await studentDetails.findByIdAndUpdate(verifyToken._id, {
      password: hashedPassword,
    });

    await resetToken.deleteMany({
      type: "StudentDetails",
      userId: verifyToken._id,
    });

    return ApiResponse.success(null, "Password Updated!").send(res);
  } catch (error) {
    console.error("Update Password Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

const searchStudentsController = async (req, res) => {
  try {
    const { enrollmentNo, name, semester, branch } = req.body;
    let query = {};
    let orConditions = [];

    // Check if at least one filter has a non-empty value
    const hasFilter = 
      (enrollmentNo && enrollmentNo.toString().trim()) ||
      (name && name.trim()) ||
      (semester && semester.toString().trim()) ||
      (branch && branch.toString().trim());

    if (!hasFilter) {
      return ApiResponse.badRequest("Select at least one filter").send(res);
    }

    try {
      // Handle enrollmentNo search - can be String like "E22273735500028"
      if (enrollmentNo && enrollmentNo.toString().trim()) {
        query.enrollmentNo = { $regex: enrollmentNo.toString().trim(), $options: "i" };
      }

      // Handle name search
      if (name && name.trim()) {
        orConditions.push(
          { firstName: { $regex: name.trim(), $options: "i" } },
          { middleName: { $regex: name.trim(), $options: "i" } },
          { lastName: { $regex: name.trim(), $options: "i" } }
        );
      }

      // Convert and validate semester if provided
      if (semester && semester.toString().trim()) {
        const semNum = parseInt(semester);
        if (!isNaN(semNum) && semNum > 0) {
          query.semester = semNum;
        }
      }

      // Validate and add branch if provided - must be valid ObjectId
      if (branch && branch.toString().trim()) {
        const branchId = branch.trim();
        if (mongoose.Types.ObjectId.isValid(branchId)) {
          query.branchId = branchId;
        }
      }

      // Add $or conditions if they exist
      if (orConditions.length > 0) {
        query.$or = orConditions;
      }

      const students = await studentDetails
        .find(query)
        .select("-password -__v")
        .populate("branchId")
        .sort({ enrollmentNo: 1 });

      if (!students || students.length === 0) {
        return ApiResponse.notFound("No students found").send(res);
      }

      return ApiResponse.success(students, "Students found successfully").send(
        res
      );
    } catch (queryError) {
      console.error("Query execution error: ", queryError);
      return ApiResponse.badRequest("Invalid search parameters").send(res);
    }
  } catch (error) {
    console.error("Search Students Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

const updateLoggedInPasswordController = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.userId;

    if (!currentPassword || !newPassword) {
      return ApiResponse.badRequest(
        "Current password and new password are required"
      ).send(res);
    }

    if (newPassword.length < 8) {
      return ApiResponse.badRequest(
        "New password must be at least 8 characters long"
      ).send(res);
    }

    const user = await studentDetails.findById(userId);
    if (!user) {
      return ApiResponse.notFound("User not found").send(res);
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password
    );
    if (!isPasswordValid) {
      return ApiResponse.unauthorized("Current password is incorrect").send(
        res
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await studentDetails.findByIdAndUpdate(userId, {
      password: hashedPassword,
    });

    return ApiResponse.success(null, "Password updated successfully").send(res);
  } catch (error) {
    console.error("Update Password Error: ", error);
    return ApiResponse.internalServerError().send(res);
  }
};

module.exports = {
  loginStudentController,
  getAllDetailsController,
  registerStudentController,
  selfRegisterStudentController,
  updateDetailsController,
  approveStudentController,
  rejectStudentController,
  getPendingStudentsController,
  deleteDetailsController,
  getMyDetailsController,
  sendForgetPasswordEmail,
  updatePasswordHandler,
  searchStudentsController,
  updateLoggedInPasswordController,
};
