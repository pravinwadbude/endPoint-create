export const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true, 
  });
};
