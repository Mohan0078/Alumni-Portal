using Alumni_Portal.Models.RequestModels;
using Alumni_Portal.Models.ResponseModel;
using Alumni_Portal.Services.Interfaces;
using Alumni_Portal.Services.Utilities;
using EntityModels.Models;
using System.Diagnostics.Metrics;
using System.Numerics;

namespace Alumni_Portal.Services.Services
{
    public class InstitutionService : IInstitutionService
    {
        private readonly AlumniPortalContext _alumniPortalContext;
        private readonly IUnitOfWork _unitOfWork;

        public InstitutionService(AlumniPortalContext alumniPortalContext, IUnitOfWork unitOfWork)
        {
            _alumniPortalContext = alumniPortalContext;
            _unitOfWork = unitOfWork;
        }

        public async Task<List<InstitutionResponseModel>> GetAllInstitutions()
        {
            var institutionsDBSet = _alumniPortalContext.Institutions;

            var institutions = institutionsDBSet.Select(x => new InstitutionResponseModel
            {
                Id = x.Id,
                Name = x.Name,
                Address = x.Address,
                City = x.City,
                Code = x.Code,
                Country = x.Country,
                CreatedAt = DateTime.Now,
                Email = x.Email,
                EstablishedYear = x.EstablishedYear,
                Logo = x.Logo,
                Phone = x.Phone,
                State = x.State,
                Status = x.Status,
                Website = x.Website,
            }).ToList();

            return institutions;
        }

        public async Task<bool> SaveInstitution(InstitutionRequestModel institutionRequestModel)
        {
            try
            {
                var institutionsDBSet = _alumniPortalContext.Institutions;

                if (institutionRequestModel.Id != null)
                {
                    var institution = institutionsDBSet.Where(x => x.Id == institutionRequestModel.Id).FirstOrDefault();
                    if(institution != null)
                    {
                        institution.Name = institutionRequestModel.Name;
                        institution.Address = institutionRequestModel.Address;
                        institution.City = institutionRequestModel.City;
                        institution.Code = institutionRequestModel.Code;
                        institution.Country = institutionRequestModel.Country;
                        institution.CreatedAt = DateTime.Now;
                        institution.Email = institutionRequestModel.Email;
                        institution.EstablishedYear = institutionRequestModel.EstablishedYear;
                        institution.Logo = institutionRequestModel.Logo;
                        institution.Phone = institutionRequestModel.Phone;
                        institution.State = institutionRequestModel.State;
                        institution.Status = institutionRequestModel.Status;
                        institution.Website = institutionRequestModel.Website;

                        institutionsDBSet.Update(institution);
                    }
                }
                else
                {
                    var institution = new Institution()
                    {
                        Id = Guid.NewGuid(),
                        Name = institutionRequestModel.Name,
                        Address = institutionRequestModel.Address,
                        City = institutionRequestModel.City,
                        Code = institutionRequestModel.Code,
                        Country = institutionRequestModel.Country,
                        CreatedAt = DateTime.Now,
                        Email = institutionRequestModel.Email,
                        EstablishedYear = institutionRequestModel.EstablishedYear,
                        Logo = institutionRequestModel.Logo,
                        Phone = institutionRequestModel.Phone,
                        State = institutionRequestModel.State,
                        Status = institutionRequestModel.Status,
                        Website = institutionRequestModel.Website,
                    };

                    institutionsDBSet.Add(institution);
                }

                return await _unitOfWork.CommitTransactionAsync() > 0;
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<InstitutionResponseModel> GetInstitutionById(Guid id)
        {
            try
            {
                var institutionsDBSet = _alumniPortalContext.Institutions;

                var institution = institutionsDBSet.Where(x => x.Id == id)
                                  .Select(x => new InstitutionResponseModel
                                  {
                                      Id = x.Id,
                                      Name = x.Name,
                                      Address = x.Address,
                                      City = x.City,
                                      Code = x.Code,
                                      Country = x.Country,
                                      CreatedAt = DateTime.Now,
                                      Email = x.Email,
                                      EstablishedYear = x.EstablishedYear,
                                      Logo = x.Logo,
                                      Phone = x.Phone,
                                      State = x.State,
                                      Status = x.Status,
                                      Website = x.Website,
                                  }).FirstOrDefault();

                return institution;
            }
            catch (Exception)
            {
                throw;
            }
        }
    }
}
