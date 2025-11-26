export const USuccessResponse = <T>(data: T) => {
  return {
    success: true,
    data,
  };
};
