$gwx_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_38 || [];
function gz$gwx_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAnimalBox']])
Z([[2,'&&'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'>'],[[7],[3,'getPermissions']],[1,0]],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'!='],[[7],[3,'isHis']],[1,'Y']]])
Z([[2,'!'],[[7],[3,'followOfficial']]])
Z([3,'matchConBg'])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'status']],[1,'报名中']])
Z([3,'matchCon'])
Z([a,[3,'font-size:'],[[2,'?:'],[[7],[3,'isLarText']],[[2,'*'],[1,24],[[7],[3,'bitTextPix']]],[1,24]],[3,'rpx;']])
Z([[6],[[7],[3,'tournamentInfo']],[3,'sponsor']])
Z([[6],[[7],[3,'tournamentInfo']],[3,'organizerSponsor']])
Z([[6],[[7],[3,'tournamentInfo']],[3,'regContact']])
Z([[6],[[7],[3,'tournamentInfo']],[3,'location']])
Z([[2,'&&'],[[6],[[7],[3,'tournamentInfo']],[3,'latitude']],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'latitude']],[[2,'-'],[1,1]]]])
Z([[6],[[7],[3,'tournamentInfo']],[3,'location2']])
Z([[2,'&&'],[[6],[[7],[3,'tournamentInfo']],[3,'latitude2']],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'latitude2']],[[2,'-'],[1,1]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'isHis']],[1,'Y']],[[6],[[7],[3,'tournamentInfo']],[3,'regStartTime']]],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'status']],[1,'进行中']]],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'status']],[1,'已结束']]])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'isHis']],[1,'Y']],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'regFlag']],[1,'C']]],[[6],[[7],[3,'tournamentInfo']],[3,'regEndTime']]])
Z(z[16])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'scheduleShow']],[1,'Y']],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'playerShow']],[1,'Y']]],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'btnDraw']],[1,'N']]],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'scheduleShow']],[1,'Y']]],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'>'],[[7],[3,'jurisdiction']],[1,0]]])
Z([3,'tableBg'])
Z([a,z[6][1],z[6][2],z[6][3]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'tournamentInfo']],[3,'scheduleShow']],[1,'Y']],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'>'],[[7],[3,'jurisdiction']],[1,0]]])
Z(z[21])
Z([[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'btnDraw']],[1,'N']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'tournamentInfo']],[3,'playerShow']],[1,'Y']],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'>'],[[7],[3,'jurisdiction']],[1,0]]])
Z(z[3])
Z([3,'margin-top:20rpx;'])
Z([3,'dateBg'])
Z([3,'margin-top:0;'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'!='],[[7],[3,'isHis']],[1,'Y']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'>'],[[7],[3,'jurisdiction']],[1,0]],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'tourType']],[1,'MINI']])
Z(z[31])
Z([[7],[3,'competitionMode']])
Z([3,'index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'itemMode']],[1,'M']])
Z(z[31])
Z(z[31])
Z(z[33])
Z(z[34])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'item']],[3,'itemMode']],[1,'M']],[[2,'!='],[[6],[[7],[3,'item']],[3,'itemMode']],[1,'O']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'tourType']],[1,'CTR']],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]]])
Z(z[31])
Z([3,'tableBg1'])
Z([a,z[6][1],[[2,'?:'],[[7],[3,'isLarText']],[[2,'*'],[1,26],[[7],[3,'bitTextPix']]],[1,26]],z[6][3]])
Z([[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'btnAlbum']],[1,'N']])
Z([[6],[[7],[3,'tournamentInfo']],[3,'liveRoomId']])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnStatistics']],[1,'Y']])
Z(z[43])
Z([a,z[6][1],z[44][2],z[6][3]])
Z([[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'btnAchievement']],[1,'N']])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnCertificate']],[1,'Y']])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnGuessing']],[1,'Y']],[[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnVote']],[1,'Y']]],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'pointMatchId']],[1,null]],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'pointMatchId']],[1,'']]]])
Z(z[43])
Z([a,z[6][1],z[44][2],z[6][3]])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnGuessing']],[1,'Y']])
Z([[2,'=='],[[6],[[7],[3,'tournamentInfo']],[3,'btnVote']],[1,'Y']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'pointMatchId']],[1,null]],[[2,'!='],[[6],[[7],[3,'tournamentInfo']],[3,'pointMatchId']],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'tournamentInfo']],[3,'infoTime']],[[2,'>'],[[6],[[7],[3,'datalist']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'tournamentInfo']],[3,'infoTime']])
Z([3,'bottomToolBg'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'tournamentInfo']],[3,'regFlag']],[1,'Y']],[[2,'!='],[[7],[3,'isHis']],[1,'Y']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'tournamentInfo']],[3,'regFlag']],[1,'N']],[[2,'=='],[[7],[3,'isHis']],[1,'Y']]])
Z([[2,'==='],[[6],[[7],[3,'tournamentInfo']],[3,'regFlag']],[1,'C']])
Z([[7],[3,'idCardShow']])
Z([3,'determine'])
Z([3,'popup'])
Z([a,[3,'display:'],[[7],[3,'dis']],[3,';']])
Z([3,'popup_box'])
Z([[7],[3,'isCheckin']])
Z([[7],[3,'discountMsg']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'FIELD_MOBILE']],[[2,'!='],[[7],[3,'FIELD_MOBILE']],[1,'']]],[[2,'==='],[[7],[3,'showBD']],[1,'FIELD_MOBILE']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'FIELD_IDCARD']],[[2,'!='],[[7],[3,'FIELD_IDCARD']],[1,'']]],[[2,'==='],[[7],[3,'showBD']],[1,'FIELD_IDCARD']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'FIELD_IDCARD']],[1,'']],[[2,'=='],[[7],[3,'FIELD_MOBILE']],[1,'']]],[[6],[[7],[3,'BDdata']],[3,'FIELD_SEX']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'FIELD_IDCARD']],[1,'']],[[2,'=='],[[7],[3,'FIELD_MOBILE']],[1,'']]],[[6],[[7],[3,'BDdata']],[3,'FIELD_BIRTHDAY']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'FIELD_IDCARD']],[1,'']],[[2,'=='],[[7],[3,'FIELD_MOBILE']],[1,'']]],[[6],[[7],[3,'BDdata']],[3,'FIELD_OLD']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'FIELD_IDCARD']],[1,'']],[[2,'=='],[[7],[3,'FIELD_MOBILE']],[1,'']]],[[6],[[7],[3,'BDdata']],[3,'FIELD_UNIT']]])
Z([[7],[3,'showBtrue']])
Z([[7],[3,'showAdFlag']])
Z([3,'_cancel'])
Z([3,'_confirm'])
Z([3,'查看详情'])
Z([3,'关闭'])
Z([3,'学会了吗'])
Z(z[66])
Z([3,'小组件'])
Z([[7],[3,'showAlertNotice']])
Z([3,'alertBg'])
Z([[2,'>'],[[6],[[7],[3,'showDatalist']],[3,'length']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'showDatalist']],[3,'length']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'showDatalist']],[1,0]],[3,'linkType']],[1,'EDIT']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_38=true;
var x=['./pages/notice/notice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_38_1()
var eJS=_v()
_(r,eJS)
if(_oz(z,0,e,s,gg)){eJS.wxVkey=1
}
var fOS=_n('view')
var cPS=_v()
_(fOS,cPS)
if(_oz(z,1,e,s,gg)){cPS.wxVkey=1
}
var hQS=_v()
_(fOS,hQS)
if(_oz(z,2,e,s,gg)){hQS.wxVkey=1
}
var aVS=_n('view')
_rz(z,aVS,'class',3,e,s,gg)
var tWS=_v()
_(aVS,tWS)
if(_oz(z,4,e,s,gg)){tWS.wxVkey=1
}
var o2S=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,7,e,s,gg)){f3S.wxVkey=1
}
var c4S=_v()
_(o2S,c4S)
if(_oz(z,8,e,s,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(o2S,h5S)
if(_oz(z,9,e,s,gg)){h5S.wxVkey=1
}
var o6S=_v()
_(o2S,o6S)
if(_oz(z,10,e,s,gg)){o6S.wxVkey=1
var o8S=_v()
_(o6S,o8S)
if(_oz(z,11,e,s,gg)){o8S.wxVkey=1
}
o8S.wxXCkey=1
}
var c7S=_v()
_(o2S,c7S)
if(_oz(z,12,e,s,gg)){c7S.wxVkey=1
var l9S=_v()
_(c7S,l9S)
if(_oz(z,13,e,s,gg)){l9S.wxVkey=1
}
l9S.wxXCkey=1
}
f3S.wxXCkey=1
c4S.wxXCkey=1
h5S.wxXCkey=1
o6S.wxXCkey=1
c7S.wxXCkey=1
_(aVS,o2S)
var eXS=_v()
_(aVS,eXS)
if(_oz(z,14,e,s,gg)){eXS.wxVkey=1
}
var bYS=_v()
_(aVS,bYS)
if(_oz(z,15,e,s,gg)){bYS.wxVkey=1
}
var oZS=_v()
_(aVS,oZS)
if(_oz(z,16,e,s,gg)){oZS.wxVkey=1
}
var x1S=_v()
_(aVS,x1S)
if(_oz(z,17,e,s,gg)){x1S.wxVkey=1
}
tWS.wxXCkey=1
eXS.wxXCkey=1
bYS.wxXCkey=1
oZS.wxXCkey=1
x1S.wxXCkey=1
_(fOS,aVS)
var oRS=_v()
_(fOS,oRS)
if(_oz(z,18,e,s,gg)){oRS.wxVkey=1
var a0S=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,21,e,s,gg)){tAT.wxVkey=1
}
var eBT=_v()
_(a0S,eBT)
if(_oz(z,22,e,s,gg)){eBT.wxVkey=1
}
var bCT=_v()
_(a0S,bCT)
if(_oz(z,23,e,s,gg)){bCT.wxVkey=1
}
var oDT=_v()
_(a0S,oDT)
if(_oz(z,24,e,s,gg)){oDT.wxVkey=1
}
tAT.wxXCkey=1
eBT.wxXCkey=1
bCT.wxXCkey=1
oDT.wxXCkey=1
_(oRS,a0S)
}
var xET=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var cKT=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,29,e,s,gg)){oLT.wxVkey=1
}
var lMT=_v()
_(cKT,lMT)
if(_oz(z,30,e,s,gg)){lMT.wxVkey=1
}
oLT.wxXCkey=1
lMT.wxXCkey=1
_(xET,cKT)
var oFT=_v()
_(xET,oFT)
if(_oz(z,31,e,s,gg)){oFT.wxVkey=1
}
var fGT=_v()
_(xET,fGT)
if(_oz(z,32,e,s,gg)){fGT.wxVkey=1
var aNT=_v()
_(fGT,aNT)
var tOT=function(bQT,ePT,oRT,gg){
var oTT=_v()
_(oRT,oTT)
if(_oz(z,35,bQT,ePT,gg)){oTT.wxVkey=1
}
oTT.wxXCkey=1
return oRT
}
aNT.wxXCkey=2
_2z(z,33,tOT,e,s,gg,aNT,'item','index','index')
}
var cHT=_v()
_(xET,cHT)
if(_oz(z,36,e,s,gg)){cHT.wxVkey=1
}
var hIT=_v()
_(xET,hIT)
if(_oz(z,37,e,s,gg)){hIT.wxVkey=1
var fUT=_v()
_(hIT,fUT)
var cVT=function(oXT,hWT,cYT,gg){
var l1T=_v()
_(cYT,l1T)
if(_oz(z,40,oXT,hWT,gg)){l1T.wxVkey=1
}
l1T.wxXCkey=1
return cYT
}
fUT.wxXCkey=2
_2z(z,38,cVT,e,s,gg,fUT,'item','index','index')
}
else{hIT.wxVkey=2
var a2T=_v()
_(hIT,a2T)
if(_oz(z,41,e,s,gg)){a2T.wxVkey=1
}
a2T.wxXCkey=1
}
var oJT=_v()
_(xET,oJT)
if(_oz(z,42,e,s,gg)){oJT.wxVkey=1
}
oFT.wxXCkey=1
fGT.wxXCkey=1
cHT.wxXCkey=1
hIT.wxXCkey=1
oJT.wxXCkey=1
_(fOS,xET)
var t3T=_mz(z,'view',['class',43,'style',1],[],e,s,gg)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,45,e,s,gg)){e4T.wxVkey=1
}
var b5T=_v()
_(t3T,b5T)
if(_oz(z,46,e,s,gg)){b5T.wxVkey=1
}
e4T.wxXCkey=1
b5T.wxXCkey=1
_(fOS,t3T)
var cSS=_v()
_(fOS,cSS)
if(_oz(z,47,e,s,gg)){cSS.wxVkey=1
}
var o6T=_mz(z,'view',['class',48,'style',1],[],e,s,gg)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,50,e,s,gg)){x7T.wxVkey=1
}
var o8T=_v()
_(o6T,o8T)
if(_oz(z,51,e,s,gg)){o8T.wxVkey=1
}
x7T.wxXCkey=1
o8T.wxXCkey=1
_(fOS,o6T)
var oTS=_v()
_(fOS,oTS)
if(_oz(z,52,e,s,gg)){oTS.wxVkey=1
var f9T=_mz(z,'view',['class',53,'style',1],[],e,s,gg)
var c0T=_v()
_(f9T,c0T)
if(_oz(z,55,e,s,gg)){c0T.wxVkey=1
}
var hAU=_v()
_(f9T,hAU)
if(_oz(z,56,e,s,gg)){hAU.wxVkey=1
}
var oBU=_v()
_(f9T,oBU)
if(_oz(z,57,e,s,gg)){oBU.wxVkey=1
}
c0T.wxXCkey=1
hAU.wxXCkey=1
oBU.wxXCkey=1
_(oTS,f9T)
}
var lUS=_v()
_(fOS,lUS)
if(_oz(z,58,e,s,gg)){lUS.wxVkey=1
var cCU=_v()
_(lUS,cCU)
if(_oz(z,59,e,s,gg)){cCU.wxVkey=1
}
cCU.wxXCkey=1
}
cPS.wxXCkey=1
hQS.wxXCkey=1
oRS.wxXCkey=1
cSS.wxXCkey=1
oTS.wxXCkey=1
lUS.wxXCkey=1
_(r,fOS)
var oDU=_n('view')
_rz(z,oDU,'class',60,e,s,gg)
var lEU=_v()
_(oDU,lEU)
if(_oz(z,61,e,s,gg)){lEU.wxVkey=1
}
var aFU=_v()
_(oDU,aFU)
if(_oz(z,62,e,s,gg)){aFU.wxVkey=1
}
var tGU=_v()
_(oDU,tGU)
if(_oz(z,63,e,s,gg)){tGU.wxVkey=1
}
lEU.wxXCkey=1
aFU.wxXCkey=1
tGU.wxXCkey=1
_(r,oDU)
var bKS=_v()
_(r,bKS)
if(_oz(z,64,e,s,gg)){bKS.wxVkey=1
}
var eHU=_mz(z,'form',['bindsubmit',65,'class',1,'style',2],[],e,s,gg)
var bIU=_n('view')
_rz(z,bIU,'class',68,e,s,gg)
var oJU=_v()
_(bIU,oJU)
if(_oz(z,69,e,s,gg)){oJU.wxVkey=1
var xKU=_v()
_(oJU,xKU)
if(_oz(z,70,e,s,gg)){xKU.wxVkey=1
}
xKU.wxXCkey=1
}
else{oJU.wxVkey=2
var oLU=_v()
_(oJU,oLU)
if(_oz(z,71,e,s,gg)){oLU.wxVkey=1
}
var fMU=_v()
_(oJU,fMU)
if(_oz(z,72,e,s,gg)){fMU.wxVkey=1
}
var cNU=_v()
_(oJU,cNU)
if(_oz(z,73,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(oJU,hOU)
if(_oz(z,74,e,s,gg)){hOU.wxVkey=1
}
var oPU=_v()
_(oJU,oPU)
if(_oz(z,75,e,s,gg)){oPU.wxVkey=1
}
var cQU=_v()
_(oJU,cQU)
if(_oz(z,76,e,s,gg)){cQU.wxVkey=1
}
oLU.wxXCkey=1
fMU.wxXCkey=1
cNU.wxXCkey=1
hOU.wxXCkey=1
oPU.wxXCkey=1
cQU.wxXCkey=1
}
oJU.wxXCkey=1
_(eHU,bIU)
_(r,eHU)
var oLS=_v()
_(r,oLS)
if(_oz(z,77,e,s,gg)){oLS.wxVkey=1
}
var xMS=_v()
_(r,xMS)
if(_oz(z,78,e,s,gg)){xMS.wxVkey=1
var oRU=_mz(z,'popup',['bind:cancel',79,'bind:confirm',1,'btn_no',2,'btn_ok',3,'content',4,'id',5,'title',6],[],e,s,gg)
_(xMS,oRU)
}
var oNS=_v()
_(r,oNS)
if(_oz(z,86,e,s,gg)){oNS.wxVkey=1
var lSU=_n('view')
_rz(z,lSU,'class',87,e,s,gg)
var aTU=_v()
_(lSU,aTU)
if(_oz(z,88,e,s,gg)){aTU.wxVkey=1
}
else{aTU.wxVkey=2
var tUU=_v()
_(aTU,tUU)
if(_oz(z,89,e,s,gg)){tUU.wxVkey=1
}
tUU.wxXCkey=1
}
aTU.wxXCkey=1
_(oNS,lSU)
}
eJS.wxXCkey=1
bKS.wxXCkey=1
oLS.wxXCkey=1
xMS.wxXCkey=1
xMS.wxXCkey=3
oNS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_38";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/notice/notice.wxml'] = [$gwx_XC_38, './pages/notice/notice.wxml'];else __wxAppCode__['pages/notice/notice.wxml'] = $gwx_XC_38( './pages/notice/notice.wxml' );
	;__wxRoute = "pages/notice/notice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/notice/notice.js";define("pages/notice/notice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/defineProperty"),a=getApp(),e=require("../../utils/fdUtil"),i=require("../../utils/util"),n=function(t,e){i.requestGet(a.globalData.url+"xqwl-club/api/tournamentInfo/detail",{id:e||t.data.historyId},(function(e){console.log(e);var n="N";"Y"==e.data.isHis&&(n="Y");var o=e.data.data,s="";if(o){if(o.name=i.replaceSpecialChar(o.name),o.location=i.replaceSpecialChar(o.location),o.playerCountFormat=i.getMillion(o.playerCount),o.viewCountsFormat=i.getMillion(o.viewCounts),s=o.scheduleDays){var r=s.split(",");if(o.scheduleDaysList=s.split(","),r.length>1)for(var d=r[0].substring(0,5),c=1;c<r.length;c++)0==r[c].indexOf(d)?r[c]=r[c].substring(5):d=r[c].substring(0,5);s=r.join(",")}if("C"===o.regFlag&&(console.log("regEndTime = ",o.regEndTime),o.regEndTime)){var l=new Date;console.log("step 1",l);var u=new Date(o.regEndTime);l>u&&(console.log("step 2",u),o.regFlag="N")}}var h=e.data.lstPartner,g=["网球记赛事首页"];if(h)for(c=0;c<h.length&&!(c>4);c++)g.push(h[c].name);var m=e.data.TOURNAMENT;"MINI"==o.tourType&&"Y"==e.data.MINIADMIN&&(m="Y"),"CPC"==o.category&&"Y"==e.data.CPCADMIN&&(m="Y"),"CTAP_TRAIN"==o.tourType&&"Y"==e.data.CPCADMIN&&(m="Y"),"板式网球"==o.tourType&&"Y"==e.data.CPTADMIN&&(m="Y");var p="N";o&&"专线"==o.status&&(console.log("进入专线模式"),p="Y"),t.setData({tournamentInfo:o,vipFlag:p,nameArr:g,lstPartner:h,scheduleDays:s,albumTags:o.albumTags,ssPrice:o.albumExpensesBaseFee,status:o.status,name:o.name,isHis:n,ACCOUNT:e.data.ACCOUNT,CREATE:e.data.CREATE,SIDELIGHTS:e.data.SIDELIGHTS,SYSADMIN:e.data.SYSADMIN,MINIADMIN:e.data.MINIADMIN,CPCADMIN:e.data.CPCADMIN,CPTADMIN:e.data.CPTADMIN,TOURNAMENT:m,TOUROWNER:e.data.TOUROWNER}),function(t){var e=a.globalData.url+"xqwl-competition/api/teamInfo/findIteminfoIndex";"Y"==t.data.vipFlag&&(console.log("进入专线模式"),e=a.globalData.url+"xqwl-club/api/itemInfo/findIteminfoIndex"),i.requestGet(e,{tournamentId:t.data.tournamentId||this.data.historyId},(function(a){if(a.data.data)for(var e=0;e<a.data.data.length;e++)a.data.data[e].itemConfig&&("N"==a.data.data[e].itemConfig.showApplyCount&&"N"==a.data.data[e].itemConfig.showApplyCount?a.data.data[e].totalTeams="":a.data.data[e].itemConfig.maxPayCount&&a.data.data[e].itemConfig.maxPayCount>0&&(a.data.data[e].totalTeams=a.data.data[e].itemConfig.maxPayCount+""));t.setData({competitionMode:a.data.data})}))}(t),wx.setNavigationBarTitle({title:i.replaceSpecialChar(o.name)}),"N"==p&&t.getBanner()}))};Page({data:{bitTextPix:1.5,isLarText:!1,isEN:!1,targetAddress:"",targetAddressBack:"",targetName:"",targetId:"",idCardShow:!1,tourCertificate:"N",followOfficial:!1,openId:"",isHis:"N",isCheckin:!1,bannerUrl:"",showBtrue:!1,hidden:!1,tournamentInfo:[],name:"",dis:"none",competitionMode:[],datalist:[],pagenum:1,inputValue:"",tournamentId:"",historyId:"",follow:0,scheduleDays:"",indicatorDots:!0,autoplay:!0,circular:!0,interval:3e3,duration:1500,swiperCurrent:!0,swiperImgs:[],showAdFlag:!1,matchType:"",albumTags:"",ssPrice:"",status:"",jurisdiction:"",jumpPage:[{name:"签表",url:"/pages/draw/draw"},{name:"成绩公告",url:"/pages/achievement/achievement"},{name:"摄影作品",url:"/MyPictur/pages/photographyWorks/photographyWorks"}],extra:{id:""},ryzsid:"",customParams:encodeURIComponent(JSON.stringify({path:"pages/index/index",pid:1})),getPermission:"",getPermissions:"",bannerUrlNum:0,FIELD_IDCARD:"",FIELD_MOBILE:"",hideModal:!0,animationData:{},shareList:[{id:"1",icon:"../../image/sharewechat.png",name:"转发给朋友/群"},{id:"2",icon:"../../image/sharemoments.png",name:"分享到朋友圈"},{id:"3",icon:"../../image/sharehome.png",name:"保存赛事码"},{id:"4",icon:"../../image/shareregist.png",name:"保存报名码"},{id:"5",icon:"../../image/sharesubscribe.png",name:"公众号传播"}],showDatalist:[],showAlertNotice:!1,positionx:345,positiony:1e3},moveBox:function(){this.setData({positionx:650,positiony:35});var t=this;setTimeout((function(){t.setData({showAnimalBox:!1})}),900)},matchManager:function(t){var a="/pages/authorization/authorization?id="+t.currentTarget.dataset.id+"&isHis="+t.currentTarget.dataset.his+"&Tname="+t.currentTarget.dataset.name;wx.navigateTo({url:a})},closeAlertNotice:function(){this.setData({showAlertNotice:!1})},receiveAlertNotice:function(t){this.setData({showAlertNotice:!1});var a=wx.getStorageSync("sysAlertNoticeList")?wx.getStorageSync("sysAlertNoticeList"):[];this.data.showDatalist.forEach((function(t){a.push(t.id)})),wx.setStorageSync("sysAlertNoticeList",a),1==this.data.showDatalist.length&&this.goto(t)},upLoadPic:function(e){e.currentTarget.dataset.index,e.currentTarget.dataset.id;var n=this;n.data.getPermissions>0||"Y"==n.data.SYSADMIN||"Y"==n.data.TOURNAMENT||"Y"==n.data.TOUROWNER?wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:a.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentad&width=750&height=300",filePath:e.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(n.setData({bannerUrlNum:++n.data.bannerUrlNum}),i.post(a.globalData.url+"xqwl-competition/api/banner/save",{picUrl:t.data.link,name:n.data.tournamentInfo.name+n.data.bannerUrlNum,tournamentId:n.data.tournamentId},(function(t){n.getBanner()})))}})}}):wx.showToast({title:"您没有权限",icon:"none",duration:2e3})},recommend:function(e){var n=this,o=e.currentTarget.dataset.id;if(e.currentTarget.dataset.adType.startsWith("WQJAD"))wx.showModal({content:"当前赛事为免费服务。如需移除网球记投放的广告，请微信联系客服13716003555。",confirmText:"确定",showCancel:!1,confirmColor:"#2ab08b",success:function(t){t.confirm}});else{var s=["删除广告图","更换广告图"];"Y"==n.data.SYSADMIN&&s.push("推荐到首页"),wx.showActionSheet({alertText:"选择操作",itemList:s,success:function(e){var s=e.tapIndex;0==s?wx.showModal({content:"确定要删除当前广告图吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&(console.log("用户点击删除"),i.requestGet(a.globalData.url+"xqwl-competition/api/banner/remove",{id:o},(function(t){n.getBanner()})))}}):1==s?wx.showModal({content:"确定要更换当前广告图吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){e.confirm&&(console.log("用户点击重新上传"),wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:a.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentad&width=750&height=300",filePath:e.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):i.post(a.globalData.url+"xqwl-competition/api/banner/update",{picUrl:t.data.link,id:o},(function(t){n.getBanner()}))}})}}))}}):2==s&&wx.showModal({content:"确定要将当前广告图推荐到首页吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&(console.log("用户点击推荐到首页"),i.requestGet(a.globalData.url+"tp-base/api/banner/recommend",{id:o,linkType:"TOUR"},(function(t){console.log(t)})))}})}})}},navigate:function(t){var a=t.currentTarget.dataset.latitude,e=t.currentTarget.dataset.longitude;a&&e&&a>0&&e>0&&wx.openLocation({latitude:a,longitude:e})},chat:function(){wx.navigateTo({url:"/pages/packageA/circle_info/index?id="+this.data.tournamentId+"&jid="+this.data.jid})},xuanshou:function(t){wx.navigateTo({url:"/pages/player/player?id="+this.data.tournamentId+"&isHis="+this.data.isHis+"&vipFlag="+this.data.vipFlag})},viewScore:function(t){var a=this.data.tournamentId,e="https://system.tennisplus.com.cn/tournament/newSystem/appViewScore?id="+a;i.gotoLink(e,"WEB","赛程表",a)},gotoGuessing:function(t){wx.navigateTo({url:"/packageGuessing/pages/betPage/betPage?id="+this.data.tournamentId+"&isHis="+this.data.isHis})},gotoVote:function(t){wx.navigateTo({url:"/packageGuessing/pages/voteRank/voteRank?id="+this.data.tournamentId})},gotoAlbum:function(t){var a=this.data.albumTags,e=this,n="";if(!a||!a.startsWith("http"))return a&&a.startsWith("#小程序")?void i.gotoLink(a,"WXAPP","照片直播",this.data.tournamentId):void wx.showModal({content:"当前赛事未开通图片直播功能。是否需要了解如何开通？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&wx.navigateTo({url:"/pages/linkJump/linkJump?id="+e.data.tournamentId+"&link=https://www.tennisplus.com.cn/index.php##r#$Site/Help#^id#$216#^title#$照片直播"})}});a=(a=(a=a.replace(/\?/g,"##")).replace(/\&/g,"#^")).replace(/\=/g,"#$"),n="/pages/linkJump/linkJump?id="+this.data.tournamentId+"&link="+a+"&title=照片直播",wx.navigateTo({url:n})},getTargetIdValue:function(t){this.setData({targetId:t.detail.value})},getTargetNameValue:function(t){this.setData({targetName:t.detail.value})},idNumberSubmit:function(){var t=this,e=this;this.setData({idCardShow:!1}),i.requestGet(a.globalData.url+"xqwl-integral/api/memberCertificateManager/generateSouvenirCard",{tournamentId:this.data.tournamentId,name:this.data.targetName,idcard:this.data.targetId},(function(a){200==a.data.code&&1==a.data.success?(console.info(a.data.data.certificateUrl),e.setData({targetAddress:a.data.data.certificateUrl,targetAddressBack:a.data.data.certificateBackUrl}),wx.navigateTo({url:"/tourCertificate/pages/reverse/reverse?targetAddress="+t.data.targetAddress+"&targetAddressBack="+t.data.targetAddressBack})):wx.showToast({title:a.data.msg,icon:"error",duration:5e3})}))},hideModalterCer:function(){this.setData({idCardShow:!1})},showTourCertificate:function(){this.setData({idCardShow:!0})},ryzs:function(){var t=this;i.requestGet(a.globalData.url+"tp-base/api/partnertournamentrelation/checkTourCertificate",{tournamentId:this.data.tournamentId},(function(a){if("Y"==a.data.data)wx.showModal({title:"请您选择",content:"",cancelText:"参赛证书",confirmText:"旅游纪念",complete:function(a){if(a.cancel){var e="/MyMatch/pages/certificate/certificate?id="+t.data.tournamentId+"&isHis="+t.data.isHis;wx.navigateTo({url:e})}a.confirm&&t.setData({idCardShow:!0})}});else{var e="/MyMatch/pages/certificate/certificate?id="+t.data.tournamentId+"&isHis="+t.data.isHis;wx.navigateTo({url:e})}}))},tap:function(){var t="";0===this.data.follow?(this.setData({follow:1}),t="Y"):(this.setData({follow:0}),t="N"),i.post(a.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:t,openId:this.data.openId,tournamentId:this.data.tournamentId||this.data.historyId},(function(t){}))},search:function(){wx.navigateTo({url:"/pages/search/search?type=PLAYER&tournamentId="+this.data.tournamentId+"&scheduleShow="+this.data.tournamentInfo.scheduleShow+"&groupShow="+this.data.tournamentInfo.groupShow+"&playerShow="+this.data.tournamentInfo.playerShow+"&advantageFlag="+this.data.tournamentInfo.advantageFlag+"&status="+this.data.status+"&isHis="+this.data.isHis})},signup:function(t){var a=this.data.tournamentInfo.regUrl;if(console.log("regUrl=",a),a){var e="SUB";a.startsWith("#小程序")&&(e="WXAPP"),i.gotoLink(a,e,"报名",this.data.tournamentId)}else wx.navigateTo({url:"../sign/sign?tournamentId="+this.data.tournamentId})},checkin:function(){var t=this;i.post(a.globalData.url+"ywh-admin/api/playerUser/itfCheckin",{tournamentId:t.data.tournamentId},(function(a){400!=a.data.code?200==a.data.code&&t.setData({lstPlayers:a.data.data.lstPlayers,ipinFee:a.data.data.ipinFee,itemFee:a.data.data.itemFee,totalFee:a.data.data.totalFee,discountMsg:a.data.data.discountMsg,ipin:a.data.data.ipin,isCheckin:!0,dis:"block"}):wx.showModal({title:"提示",content:a.data.msg,showCancel:!1,complete:function(t){t.confirm&&(a.data.msg.startsWith("签到前")||a.data.msg.startsWith("IPIN格式错误")||a.data.msg.startsWith("未维护IPIN信息"))&&wx.navigateTo({url:"/pages/profile/profile"})}})}))},bindPayCheckin:function(t){for(var e=this,n=this.data.ipin+"注册费"+this.data.ipinFee/100+"元",o=0;o<this.data.lstPlayers.length;o++)n=n+" + "+this.data.lstPlayers[o].itemName+"参赛费"+this.data.lstPlayers[o].itemFee/100+"元";this.data.discountMsg&&(n=n+"减免规则："+this.data.discountMsg),i.requestGet(a.globalData.url+"ywh-admin/api/orderinfo/payOrderByType",{tournamentId:this.data.tournamentId,businessId:this.data.ipin,orderType:"itfCheckin",desc:n,fee:this.data.totalFee},(function(t){wx.requestPayment({timeStamp:t.data.data.timeStamp,nonceStr:t.data.data.nonceStr,package:t.data.data.package+"",signType:"MD5",paySign:t.data.data.paySign,success:function(t){wx.showModal({title:"成功",content:"在线签到成功",complete:function(t){t.cancel,t.confirm}}),e.setData({dis:"none",inputValue:""})}})}))},popup:function(){var t=this,e=this;this.setData({isCheckin:!1,dis:"block"}),i.requestGet(a.globalData.url+"xqwl-competition/api/itemconfig/mandatory",{tournamentId:this.data.tournamentId||this.data.historyId},(function(a){var i=a.data.data,n={};if(""!=i)i.forEach((function(t){"FIELD_MOBILE"===t?e.setData({FIELD_MOBILE:!0,showBD:"FIELD_MOBILE"}):"FIELD_IDCARD"===t?e.setData({FIELD_IDCARD:!0,showBD:"FIELD_IDCARD"}):"FIELD_SEX"===t?(n.FIELD_SEX=!0,e.setData({BDdata:n})):"FIELD_BIRTHDAY"===t?(n.FIELD_BIRTHDAY=!0,e.setData({BDdata:n})):"FIELD_OLD"===t?(n.FIELD_OLD=!0,e.setData({BDdata:n})):"FIELD_UNIT"===t&&(n.FIELD_UNIT=!0,e.setData({BDdata:n}))}));else{wx.showToast({title:"该赛事只提供姓名，为避免错误绑定，本赛事不能绑定",icon:"none",duration:3e3});var o=setTimeout((function(a){t.setData({dis:"none"}),clearTimeout(o)}),3e3)}e.data.FIELD_MOBILE&&e.data.FIELD_IDCARD&&e.setData({showBD:"FIELD_IDCARD"})}))},popupclose:function(){this.setData({dis:"none",inputValue:""})},determine:function(t){var e=this,n="",o=t.detail.value,s=o.name,r=o.phone,d=o.IdNumber,c=o.sex,l=o.old,u=o.unit,h=o.birthday;""==s&&(n+="姓名 "),""!=e.data.FIELD_MOBILE&&e.data.FIELD_MOBILE&&"FIELD_MOBILE"===e.data.showBD&&""==r&&(n+="手机号 "),""!=e.data.FIELD_IDCARD&&e.data.FIELD_IDCARD&&"FIELD_IDCARD"===e.data.showBD&&""==d&&(n+="身份证 "),""==e.data.FIELD_MOBILE&&""==e.data.FIELD_IDCARD&&e.data.BDdata.FIELD_SEX&&(""==c?n+="性别":"女"===c?c="F":"男"===c&&(c="M")),""==e.data.FIELD_MOBILE&&""==e.data.FIELD_IDCARD&&e.data.BDdata.FIELD_BIRTHDAY&&""==h&&(n+="生日"),""==e.data.FIELD_MOBILE&&""==e.data.FIELD_IDCARD&&e.data.BDdata.FIELD_UNIT&&""==u&&(n+="单位"),""==e.data.FIELD_IDCARD&&""==e.data.FIELD_MOBILE&&e.data.BDdata.FIELD_UNIT&&""==u&&(n+="单位"),""==n?i.post(a.globalData.url+"xqwl-competition/api/playerUser/playersBinding",{tournamentId:e.data.tournamentId||e.data.historyId,name:s,phone:r,idNumber:d,sex:c,old:l,unit:u,birthday:h},(function(t){if(400==t.data.code)null!=d&&""!=d?e.setData({FIELD_IDCARD:"",showBD:"FIELD_MOBILE"}):""!=r&&null!=r?e.setData({FIELD_MOBILE:"",showBD:"FIELD_IDCARD"}):e.setData({showBD:""}),"未匹配到相关信息，请确认参赛人员信息后再次匹配！"!==t.data.msg&&"该选手已绑定，不能重复操作"!==t.data.msg||e.setData({inputValue:"",dis:"none"}),wx.showToast({title:t.data.msg,icon:"none",duration:2e3});else if(200==t.data.code){wx.showToast({title:t.data.msg,icon:"none",duration:3e3});var a=setTimeout((function(){e.setData({inputValue:"",dis:"none"}),clearTimeout(a)}),3e3)}})):wx.showToast({title:"请填写"+n,icon:"none",duration:2e3})},onLoad:function(t){var e=this,n=decodeURIComponent(t.scene),o=t.id?t.id:n,s=t.linkType;!function(t){var e=wx.getStorageSync("openId");e?(a.globalData.openid=e,t.setData({openId:e})):wx.login({success:function(e){e.code?wx.request({url:a.globalData.url+"xqwl-competition/api/getOpenId",method:"get",data:{code:e.code},header:{"content-type":"application/json"},success:function(e){wx.setStorageSync("openId",e.data.openid),a.globalData.openid=e.data.openid,t.setData({openId:e.data.openid}),i.requestGet(a.globalData.url+"xqwl-competition/api/permissionlog/getPermissionLogCount",{applicationType:"TOURNAMENT",openId:t.data.openId,tournamentId:t.data.tournamentId},(function(a){wx.setStorageSync("getPermissions",a.data),t.setData({getPermissions:a.data,jurisdiction:a.data})})),i.requestGet(a.globalData.url+"xqwl-competition/api/permissionlog/getPermissionLogCount",{applicationType:"ACCOUNT",openId:t.data.openId,tournamentId:t.data.tournamentId},(function(a){wx.setStorageSync("getPermission",a.data),t.setData({getPermission:a.data})}))}}):console.log("登陆失败")}})}(this);var r=wx.getStorageSync("openId"),d=getCurrentPages();t=d[d.length-1].options,this.data.isHis,t.bannerUrl;this.getdatalist(o,1),this.setData({linkType:s,tournamentId:o,historyId:t.historyId,openId:r,windowHeight:getApp().globalData.windowHeight}),t.jid&&this.setData({jid:t.jid}),i.requestGet(a.globalData.url+"tp-base/api/serviceuser/getFollow",{unionid:wx.getStorageSync("unionid")},(function(t){200==t.data.code&&t.data.data&&e.setData({followOfficial:!0})}));var c=wx.getStorageSync("isLarText"),l=wx.getStorageSync("isEN");this.setData({isLarText:c,isEN:l}),this.englishSwich(),wx.getStorageSync("isShowed")||(this.enBgAction(),this.setData({showAnimalBox:!0}),wx.setStorageSync("isShowed",!0))},englishSwich:function(){var t={searchTitle:this.data.isEN?"find order of play and draws":"输入姓名查找场地和签表",titleTag:this.data.isEN?"Signing up":"报名中",zbUnit:this.data.isEN?"Organize":"主办单位",cbUnit:this.data.isEN?"Undertake":"承办单位",phone:this.data.isEN?"Contact":"联系电话",matchAddr:this.data.isEN?"Address":"比赛地址",otherAddr:this.data.isEN?"Sub-venue":"分赛场",naviBtn:this.data.isEN?"Navigation":"导航",matchDate:this.data.isEN?"Date":"比赛日期",matchManager:this.data.isEN?"Setting":"赛事管理",applyDate:this.data.isEN?"Registration Time":"报名时间",applyDateTo:this.data.isEN?"To":"至",checkinTime:this.data.isEN?"Check in deadline":"签到截止时间",matchTable:this.data.isEN?"Schedule":"赛程表",playerList:this.data.isEN?"Players":"选手名单",applyTable:this.data.isEN?"Draws":"签表",dynamicTable:this.data.isEN?"Order of Play":"动态秩序表",matchProject:this.data.isEN?"Events":"比赛项目",offlineMatch:this.data.isEN?"Offline Match":"线下赛",instrestMatch:this.data.isEN?"Fun Match":"趣味赛",onlineMatch:this.data.isEN?"Online Match（click jump）":"线上赛（点击跳转）",addProject:this.data.isEN?"Add Event":"添加项目",picLive:this.data.isEN?"Photo Live":"图片直播",videoLive:this.data.isEN?"Video Live":"视频直播",notEnable:this.data.isEN?"Not Available":"未开通",scoreNotice:this.data.isEN?"Results":"成绩公告",ballCicle:this.data.isEN?"Tennis Moments":"网友圈",matchCer:this.data.isEN?"Certificate":"参赛证书",prizeGiving:this.data.isEN?"Prize Quiz":"有奖竞猜",popularity:this.data.isEN?"Vote":"人气投票",pointSort:this.data.isEN?"Points Ranking":"积分排名",bindPlayer:this.data.isEN?"Player Bind":"选手绑定",countData:this.data.isEN?"Data Statistics":"数据统计",matchNotice:this.data.isEN?"Notice":"赛事通知",matchRules:this.data.isEN?"Match Rules":"竞赛规程",share:this.data.isEN?"Share":"分享",focusToTop:this.data.isEN?"Follow":"关注并置顶",cancelToTop:this.data.isEN?"Cancel Follow":"取消关注",brandMatch:this.data.isEN?"Brand":"品牌赛事",signUp:this.data.isEN?"Sign Up":"立即报名",checkin:this.data.isEN?"Online Check-in":"线上签到"};this.setData({enData:t})},onReady:function(){},callPhone:function(t){var a,i=(null===(a=t.currentTarget.dataset.info.match(/\d+/g))||void 0===a?void 0:a.join(""))||"";i&&wx.makePhoneCall({phoneNumber:i,fail:function(t){e.showFaileAction(t)}})},getBanner:function(){var t=this;i.requestGet(a.globalData.url+"xqwl-competition/api/banner/tourBanner",{tournamentId:this.data.tournamentId},(function(e){console.log("that.data.tournamentInfo.serviceLevel = "+t.data.tournamentInfo.serviceLevel);var n=e.data.data;t.data.tournamentInfo.serviceLevel<10&&"MINI"!=t.data.tournamentInfo.tourType?i.requestGet(a.globalData.url+"xqwl-competition/api/banner/tourBanner",{tournamentId:"WQJAD"},(function(a){if(n){var e=a.data.data;n=e.concat(n)}else n=a.data.data;t.setData({swiperImgs:n,showAdFlag:!0})})):t.setData({swiperImgs:n,showAdFlag:!1})}))},getSecondFormatWithStr:function(t){var a=new Date(t.replace(/-/g,"/"));return Math.floor(a.getTime()/1e3)},getdatalist:function(t,e){var n=this;i.requestGet(a.globalData.url+"xqwl-competition/api/tournamentInfo/announcementList",{tournamentId:t,current:e,size:999},(function(t){console.log("westson--announcementList->",t);var a=t.data.data.records,e=wx.getStorageSync("sysAlertNoticeList");a.forEach((function(t){if(t.dialog&&!e.includes(t.id)){var a=n.getSecondFormatWithStr(t.beginTime),i=n.getSecondFormatWithStr(t.endTime),o=Math.floor(Date.now()/1e3);o>a&&o<=i&&n.data.showDatalist.push(t)}})),n.data.showDatalist.length>0&&n.setData({showDatalist:n.data.showDatalist,showAlertNotice:!0}),n.setData({datalist:t.data.data.records})}))},project:function(t){console.log("tap");var a=this.data.tournamentId,e=t.currentTarget.dataset.projectid,i=this.data.isHis;wx.navigateTo({url:"/pages/draw/draw?id="+a+"&itemId="+e+"&index="+t.currentTarget.dataset.index+"&itemMode="+t.currentTarget.dataset.itemmode+"&swissRoundCount="+t.currentTarget.dataset.swissroundcount+"&isHis="+i+"&status="+this.data.status})},bindEditItemInfo:function(t){if(console.log("longpress"),"Y"==this.data.SYSADMIN||"Y"==this.data.TOURNAMENT||"Y"==this.data.TOUROWNER)if("MINI"!=this.data.tournamentInfo.tourType){var a=this.data.tournamentId,e=t.currentTarget.dataset.projectid;wx.showModal({content:"是否要修改项目配置？修改配置后将重置该项目比赛数据！",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&wx.navigateTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+a+"&itemId="+e})}})}else wx.showModal({content:"小网球赛事项目只能网页管理后台修改",showCancel:!1,confirmText:"确定",confirmColor:"#2ab08b",success:function(t){t.confirm}})},archive:function(t){var e=this;wx.showModal({content:"是否将赛事归档？归档后数据可以在历史赛事查看。",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&i.requestGet(a.globalData.url+"xqwl-competition/api/tournamentInfo/conversion",{id:e.data.tournamentId},(function(t){console.log(t.data),200==t.data.code?(console.log("res1.data.code == 200"),wx.navigateBack()):wx.showToast({title:t.msg,icon:"none",duration:5e3})}))}})},clickAd:function(t){var e=t.currentTarget.dataset.id;i.requestGet(a.globalData.url+"tp-base/api/adclicklog/onClick",{adId:e},(function(t){console.log("onClick",t)})),this.goto(t)},goto:function(t){var a=t.currentTarget.dataset.linkurl,e=t.currentTarget.dataset.linktype,n=t.currentTarget.dataset.title,o=t.currentTarget.dataset.id;if("INFORMATION"!=o){var s=t.currentTarget.dataset.remarks;"WXAPP"==e&&(n=s),console.log(n),i.gotoLink(a,e,n,o)}else{var r="/MyMatch/pages/information/information?tournamentId="+this.data.tournamentInfo.id;wx.navigateTo({url:r})}},onShow:function(){console.log("。。。。。。。。。。。。");n(this,this.data.tournamentId)},shouquan:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]&&(null==a.authSetting["scope.userLocation"]||a.authSetting["scope.userLocation"])||t.setData({showBtrue:!0})}})},bindGetUserInfo:function(t){if(this.setData({userInfo:t.detail.userInfo}),t.detail.userInfo){this.setData({showBtrue:!1});var e=a.getProfile();e&&e.realName||(console.log("未绑定用户"),wx.showModal({content:"请先完善个人资料！",showCancel:!1,confirmText:"确定",confirmColor:"#2ab08b",success:function(t){t.confirm&&wx.navigateTo({url:"/pages/profile/profile"})}}))}else this.setData({showBtrue:!1})},onShareAppMessage:function(){return i.requestGet(a.globalData.url+"tp-base/api/integral-period-record/forwardMatch",{},(function(t){})),{title:"【"+this.data.tournamentInfo.province+"】"+i.replaceSpecialChar(this.data.tournamentInfo.name),imageUrl:this.data.tournamentInfo.bannerUrl,path:"/pages/notice/notice?id="+this.data.tournamentInfo.id}},onShareTimeline:function(){return i.requestGet(a.globalData.url+"tp-base/api/integral-period-record/forwardMatch",{},(function(t){})),{title:i.replaceSpecialChar(this.data.tournamentInfo.name),query:"id="+this.data.tournamentInfo.id,imageUrl:this.data.tournamentInfo.bannerUrl}},doShare:function(t){console.log(t);var a=t.currentTarget.dataset.id;if(console.log(a),"1"==a)console.log("id = 1");else if("2"==a)wx.showModal({title:"帮助",content:"点击右上角的“...”，然后选择“分享到朋友圈",showCancel:!1,success:function(t){t.confirm?console.log("用户点击确定"):t.cancel&&console.log("用户点击取消")}});else if("3"==a){(e=this.data.tournamentInfo.homeWxacodeUrl)?wx.downloadFile({url:e,success:function(t){wx.showShareImageMenu({path:t.tempFilePath})}}):wx.showModal({title:"提示",content:"当前赛事未生成赛事码，请联系客服。",showCancel:!1,success:function(t){t.confirm?console.log("用户点击确定"):t.cancel&&console.log("用户点击取消")}})}else if("4"==a){(e=this.data.tournamentInfo.regWxacodeUrl)?wx.downloadFile({url:e,success:function(t){wx.showShareImageMenu({path:t.tempFilePath})}}):wx.showModal({title:"提示",content:"当前赛事未生成报名码，请联系客服。",showCancel:!1,success:function(t){t.confirm?console.log("用户点击确定"):t.cancel&&console.log("用户点击取消")}})}else if("5"==a){var e="pages/notice/notice?id="+this.data.tournamentId;wx.setClipboardData({data:e,success:function(t){wx.getClipboardData({success:function(t){console.log(t.data)}})}}),wx.showModal({title:"提示",content:"小程序链接"+e+"已复制到剪贴板。是否查看操作说明？",showCancel:!0,success:function(t){t.confirm?console.log("用户点击确定"):t.cancel&&console.log("用户点击取消")}})}this.hideModal()},enBgAction:function(){var t=this;wx.showActionSheet({alertText:"字体和语言切换/Font and Language switching",itemList:["标准中文","大字体中文","English"],success:function(a){var e=a.tapIndex;0==e?(t.setData({isLarText:!1,isEN:!1}),wx.setStorageSync("isLarText",!1),wx.setStorageSync("isEN",!1)):1==e?(t.setData({isLarText:!0,isEN:!1}),wx.setStorageSync("isLarText",!0),wx.setStorageSync("isEN",!1)):(t.setData({isLarText:!1,isEN:!0}),wx.setStorageSync("isLarText",!1),wx.setStorageSync("isEN",!0)),t.englishSwich()},complete:function(){t.moveBox()}})},showPartner:function(){var t=this;wx.showActionSheet({alertText:"点击查看品牌/网协首页",itemList:t.data.nameArr,success:function(a){var e=a.tapIndex;if(0==e)wx.switchTab({url:"/pages/index/index"});else{var i="/pages/partnerHomepage/partnerHomepage?id="+t.data.lstPartner[e-1].id+"&type=tour";wx.redirectTo({url:i})}}})},showModal:function(){var t=this;t.setData({hideModal:!1});var a=wx.createAnimation({duration:180,timingFunction:"ease"});this.animation=a,setTimeout((function(){t.fadeIn()}),0)},hideModal:function(){var t=this,a=wx.createAnimation({duration:200,timingFunction:"ease"});this.animation=a,t.fadeDown(),setTimeout((function(){t.setData({hideModal:!0})}),100)},fadeIn:function(){this.animation.translateY(0).step(),this.setData({animationData:this.animation.export()})},fadeDown:function(){this.animation.translateY(100).step(),this.setData({animationData:this.animation.export()})},yincang:function(t){setTimeout(function(){this.setData({hidden:!0})}.bind(this))},xianshi:function(t){setTimeout(function(){this.setData({hidden:!1})}.bind(this))},onPullDownRefresh:function(){setTimeout((function(){wx.stopPullDownRefresh()}),1e3)}});
},{isPage:true,isComponent:true,currentFile:'pages/notice/notice.js'});require("pages/notice/notice.js");