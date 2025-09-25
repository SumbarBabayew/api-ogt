#!/bin/bash
CONFIG_PATH="$(pwd)/config/config.json"
seeders=(
    "seeders/20230925045822-Admin.js"
    "seeders/20240807115816-Event.js"
    "seeders/20240126042536-AppConfig.js"
    "seeders/20240815073727-Onboarding.js"
    "seeders/20231023051001-HomePdf.js"
    "seeders/20240123104656-Organizer.js"
    "seeders/20231205055527-FlightCountry.js"
    "seeders/20230926043318-AboutConference.js"
    "seeders/20240123105459-Feedback.js"
    "seeders/20240123094233-Participant.js"
    "seeders/20240516055338-ParticipantCategory.js"
    "seeders/20231017062226-User.js"
    "seeders/20240123103508-Partner.js"
    "seeders/20240125111246-Gallery.js"
    "seeders/20240808113813-AvailableFlight.js"
    "seeders/20240808133701-Transfer.js"
    "seeders/20240808140758-TransferFeature.js"
    "seeders/20240816074305-Agenda.js"
    "seeders/20240419072220-Session.js"
    "seeders/20240819111149-Hotel.js"
    "seeders/20240819120406-RoomFeature.js"
    "20240902143256-ParticipantCompany.js"
    )

for seeder in "${seeders[@]}"
do
  echo "Running seeder: $seeder"
  npx sequelize db:seed --config "$CONFIG_PATH" --seed "$seeder" || exit 1
done
