
function requireTeacher(req, res, next) {
  const user = req.session?.user;

  if (!user || user.role !== "teacher") {
    return res.status(401).json({
      message: "Bạn cần đăng nhập bằng tài khoản giáo viên."
    });
  }

  next();
}

module.exports = requireTeacher;
