namespace Alumni_Portal.Models.RequestModels
{
    public class SaveUserRequestModel
    {
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Phone {  get; set; }
        public Guid CreatedBy { get; set; }
        public Guid RoleId { get; set; }
        public Guid InstitutionId { get; set; }
    }
}
