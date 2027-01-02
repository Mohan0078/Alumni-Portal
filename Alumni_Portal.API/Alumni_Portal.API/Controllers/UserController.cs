using Alumni_Portal.Models.RequestModels;
using Alumni_Portal.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Alumni_Portal.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var result = await _userService.GetUserList();

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> SaveUser(SaveUserRequestModel saveUserRequestModel)
        {
            var result = await _userService.SaveUser(saveUserRequestModel);

            return Ok(result);
        }
    }
}
