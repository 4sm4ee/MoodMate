<?php

namespace Database\Seeders;
use App\Models\Tip;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TipSeeder extends Seeder {
    public function run(): void {
        Tip::create(['content' => 'Le sourire est la clé qui ouvre toutes les portes."']);
        Tip::create(['content' => 'Ce qui ne me tue pas me rend plus fort.']);
        Tip::create(['content' => 'Prends soin de ton corps, c’est le seul endroit où tu dois vivre.']);      
        Tip::create(['content' => 'Le plus grand voyage est celui qui mène à l’intérieur de soi.']);
        Tip::create(['content' => 'Chaque jour est une nouvelle chance de changer votre vie.']); 
          Tip::create(['content' => 'Bougez un peu chaque jour.']); 
            Tip::create(['content' => 'Écrivez vos pensées positives.']); 
              Tip::create(['content' => 'Parlez à quelqu’un de confiance.']); 


}

}