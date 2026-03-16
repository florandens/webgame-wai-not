-x+ Code voor werking met API: +x-

Alles van database start vanaf lijn 704-775, de database die ik zelf heb opgesteld werkt met user_id om zo de juist returnwaarde te krijgen. Deze id moet veranderen naar de game naam.
Om het te laten werken heb ik al dingen klaargezet: 
	lijn 709: Hier is er een if statement met een 'or', deze 'or' gaat er van uit dat iemand die nog niet gespeeld heeft een score null terugkrijgt (ben niet zeker moest het een andere waarde zijn mag u die 'or' aanpassen)
	lijn 720: Vervangen door lijn 721
	lijn 739: Vervangen door lijn 740 (moest het zo juist zijn)
	lijn 755: Vervangen door lijn 756
	lijn 767: Tot lijn 772 vervangen door lijn 773 (hier kijk ik of er user was mee gegeven om in mijn json ook een online te krijgen, moest er geen gebruiker in gelogt zijn ga ik van uit dat log_in value overal false is).
In de lijnen die vervangen zijn heb ik "gamename" gezet. Deze variable zou wel moeten gedeclareerd worden, op lijn 23 staat de user_id die ik gebruikt heb. Deze variabele mag vervangen worden door:
var gamename = (welke naam je wilt geven aan onze game).