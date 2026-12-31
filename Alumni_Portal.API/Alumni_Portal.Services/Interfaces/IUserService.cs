using Alumni_Portal.Models.ResponseModel;

namespace Alumni_Portal.Services.Interfaces
{
    public interface IUserService
    {
        Task<List<UserResponseModel>> GetUserList();
    }
}
