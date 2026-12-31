using Alumni_Portal.Models.ResponseModel;
using Alumni_Portal.Services.Interfaces;
using Alumni_Portal.Services.Utilities;
using EntityModels.Models;

namespace Alumni_Portal.Services.Services
{
    public class UserService : IUserService
    {
        private readonly AlumniPortalContext _alumniPortalContext;
        private readonly IUnitOfWork _unitOfWork;

        public UserService(AlumniPortalContext alumniPortalContext, IUnitOfWork unitOfWork)
        {
            _alumniPortalContext = alumniPortalContext;
            _unitOfWork = unitOfWork;
        }

        public async Task<List<UserResponseModel>> GetUserList()
        {
            try
            {
                var userDBSet = _alumniPortalContext.Users;

                var users = userDBSet.Select(x => new UserResponseModel
                {
                   Id = x.Id,
                   Name = x.Name,
                   Email = x.Email,
                   Phone = x.Phone,
                   //RoleId = "",
                   //RoleName = "",
                   Status = x.Status,
                   CreatedBy = "",
                   CreatedOn = x.CreatedAt
                }).ToList();

                return users;
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
