import { Request, Response } from "express";
import { CandidatureService } from "../services/candidature.service";
import { reponseSucces, reponseErreur } from "../utils/reponse";

export class CandidatureController {
  private candidatureService = new CandidatureService();

  // POST /api/candidatures/postuler
  postuler = async (req: Request, res: Response) => {
    try {
      const idCandidat = req.utilisateur.candidat?.id;
      if (!idCandidat) {
        return reponseErreur(res, 403, "Accès réservé aux candidats");
      }

      const candidature = await this.candidatureService.postuler(idCandidat, req.body);
      return reponseSucces(res, candidature, "Candidature envoyée avec succès", 201);
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // GET /api/candidatures/mes-candidatures
  obtenirMesCandidatures = async (req: Request, res: Response) => {
    try {
      if (!req.utilisateur) {
        return res.status(404).send({
          error: "User not found",
          success: false
        })
      }
      if (!req.utilisateur.candidat) {
        return res.status(404).send({
          error: "Candidate account not found",
          success: false
        })
      }
      const idCandidat = req.utilisateur.candidat.id;
      if (!idCandidat) {
        return reponseErreur(res, 403, "Accès réservé aux candidats");
      }

      const candidatures = await this.candidatureService.obtenirCandidaturesCandidat(idCandidat);
      return reponseSucces(res, candidatures, "Candidatures récupérées avec succès");
    } catch (error: any) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // GET /api/candidatures/entreprise
  obtenirCandidaturesEntreprise = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const filtres = {
        statut: req.query.statut as string,
        score_min: req.query.score_min ? parseInt(req.query.score_min as string) : undefined,
        score_max: req.query.score_max ? parseInt(req.query.score_max as string) : undefined,
        competences: req.query.competences ? (req.query.competences as string).split(',') : undefined,
        date_debut: req.query.date_debut ? new Date(req.query.date_debut as string) : undefined,
        date_fin: req.query.date_fin ? new Date(req.query.date_fin as string) : undefined,
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        id_offre: req.query.id_offre as string, // Filtrer par offre spécifique
      };

      const candidatures = await this.candidatureService.obtenirCandidaturesEntreprise(idEntreprise, filtres);
      return reponseSucces(res, candidatures, "Candidatures récupérées avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // GET /api/candidatures/offre/:idOffre - Candidatures pour une offre spécifique
  obtenirCandidaturesParOffre = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const { idOffre } = req.params;
      const filtres = {
        statut: req.query.statut as string,
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      const candidatures = await this.candidatureService.obtenirCandidaturesParOffre(idOffre, idEntreprise, filtres);
      return reponseSucces(res, candidatures, "Candidatures pour l'offre récupérées avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // GET /api/candidatures/:id/details - Détails complets d'une candidature
  obtenirDetailsCandidature = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const candidature = await this.candidatureService.obtenirDetailsCandidature(req.params.id, idEntreprise);
      return reponseSucces(res, candidature, "Détails de la candidature récupérés avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // PUT /api/candidatures/:id/statut
  modifierStatut = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const candidature = await this.candidatureService.modifierStatutCandidature(
        req.params.id,
        idEntreprise,
        req.body
      );
      return reponseSucces(res, candidature, "Statut modifié avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // POST /api/candidatures/:id/shortlist
  shortlister = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const candidature = await this.candidatureService.shortlisterCandidat(req.params.id, idEntreprise);
      return reponseSucces(res, candidature, "Candidat présélectionné avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // POST /api/candidatures/:id/refuser
  refuser = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const { motif_refus } = req.body;
      const candidature = await this.candidatureService.refuserCandidat(req.params.id, idEntreprise, motif_refus);
      return reponseSucces(res, candidature, "Candidature refusée");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // POST /api/candidatures/:id/accepter
  accepter = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const candidature = await this.candidatureService.accepterCandidat(req.params.id, idEntreprise);
      return reponseSucces(res, candidature, "Candidature acceptée avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };

  // GET /api/candidatures/statistiques
  obtenirStatistiques = async (req: Request, res: Response) => {
    try {
      const idEntreprise = req.utilisateur.entreprise?.id;
      if (!idEntreprise) {
        return reponseErreur(res, 403, "Accès réservé aux entreprises");
      }

      const statistiques = await this.candidatureService.obtenirStatistiquesEntreprise(idEntreprise);
      return reponseSucces(res, statistiques, "Statistiques récupérées avec succès");
    } catch (error) {
      return reponseErreur(res, error.statusCode || 500, error.message);
    }
  };
}
