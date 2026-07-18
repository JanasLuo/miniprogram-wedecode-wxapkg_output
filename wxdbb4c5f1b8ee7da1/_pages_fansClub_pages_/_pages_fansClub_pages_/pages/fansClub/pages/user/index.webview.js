$gwx29_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_18 || [];
function gz$gwx29_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'猫眼影迷会'])
Z([3,'header'])
Z([a,[3,'padding-top:'],[[7],[3,'headerPaddingTop']],[3,'rpx']])
Z([[2,'?:'],[[7],[3,'hasLogin']],[1,''],[1,'goToLogin']])
Z([3,'avatar'])
Z([[2,'||'],[[6],[[7],[3,'user']],[3,'avatar']],[1,'https://s0.pipi.cn/wxapp/images/fansclub/default-avatar.png']])
Z([3,'nickname'])
Z([a,[[6],[[7],[3,'user']],[3,'nickName']]])
Z([3,'role'])
Z([a,[[6],[[7],[3,'role']],[3,'roleName']]])
Z([3,'body'])
Z([3,'one-px-border-bottom tabs-bar'])
Z([[7],[3,'isChairman']])
Z([3,'switchTab'])
Z([a,[3,'underline '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'chairman']],[1,'active'],[1,'']]])
Z([3,'chairman'])
Z([3,'我负责的'])
Z(z[13])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'chairman']],[1,''],[1,'active']],[3,' '],[[2,'?:'],[[7],[3,'isChairman']],[1,'underline'],[1,'']]])
Z([3,'member'])
Z([3,'我参与的'])
Z([3,'activity-list'])
Z([[2,'!=='],[[7],[3,'activeTab']],[1,'chairman']])
Z([[7],[3,'responsibleActivityInfos']])
Z([[6],[[7],[3,'item']],[3,'fanActivityItemId']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'activeTab',[[7],[3,'activeTab']]]])
Z([3,'activity-item'])
Z([[2,'==='],[[6],[[7],[3,'responsibleActivityInfos']],[3,'length']],[1,0]])
Z([3,'no-activity'])
Z([3,'empty-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/fansclub/empty.png'])
Z([3,'您还没有负责任何活动哦~'])
Z([[2,'!=='],[[7],[3,'activeTab']],[1,'member']])
Z([[7],[3,'takePartInActivityInfos']])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[2,'==='],[[6],[[7],[3,'takePartInActivityInfos']],[3,'length']],[1,0]])
Z(z[28])
Z(z[29])
Z(z[30])
Z([3,'您还没有参与任何活动哦~'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'activeTab']],[1,'member']]],[[2,'=='],[[6],[[7],[3,'takePartInActivityInfos']],[3,'length']],[1,0]]])
Z([3,'floating-tips'])
Z([[2,'?:'],[[7],[3,'isIphoneX']],[1,'bottom: 188rpx;'],[1,'']])
Z([3,'快去活动页参与活动吧'])
Z(z[26])
Z(z[26])
Z([[2,'==='],[[7],[3,'activeTab']],[1,'member']])
Z([a,[3,'task-status task-status-'],[[7],[3,'taskStatus']]])
Z([a,[[7],[3,'taskStatusDesc']]])
Z([3,'info'])
Z([3,'none'])
Z([a,[3,'/pages/fansClub/pages/activity/detail?activityId\x3d'],[[7],[3,'fanActivityId']]])
Z([3,'poster'])
Z([3,'aspectFill'])
Z([[7],[3,'imageURL']])
Z([3,'desc'])
Z([3,'title text-ellipsis2'])
Z([a,[[7],[3,'fanActivityName']]])
Z([a,[[7],[3,'cityName']],[3,' / '],[[7],[3,'cinemaName']]])
Z([a,[[7],[3,'showTime']]])
Z(z[48])
Z([3,'seat-num'])
Z([a,[[7],[3,'seatNum']],[3,'人']])
Z(z[48])
Z([a,[[7],[3,'phoneNum']]])
Z([3,'limit'])
Z([a,[3,'名额'],[[7],[3,'limitNum']]])
Z([a,[3,'（已有'],[[7],[3,'signUpNum']],[3,'人报名）']])
Z([[2,'==='],[[7],[3,'activeTab']],[1,'chairman']])
Z([3,'buttons'])
Z([[2,'>='],[[7],[3,'groupStatus']],[1,0]])
Z([3,'btn'])
Z(z[52])
Z([a,[3,'./group?fanActivityItemId\x3d'],[[7],[3,'fanActivityItemId']],[3,'\x26groupStatus\x3d'],[[7],[3,'groupStatus']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'groupStatus']],[1,0]],[1,'创建'],[1,'编辑']],[3,'群组']])
Z([3,'btn showupFans'])
Z(z[52])
Z([a,[3,'/pages/fansClub/pages/activity/attendance?fanActivityItemId\x3d'],z[75][2],[3,'\x26needSignUp\x3d'],[[7],[3,'needSignUp']]])
Z([3,'到场影迷'])
Z([[2,'==='],[[7],[3,'needSignUp']],[1,0]])
Z([3,'btn sign-up'])
Z(z[52])
Z([a,[3,'/pages/fansClub/pages/activity/sign?fanActivityItemId\x3d'],z[75][2]])
Z([3,'签到'])
Z([[2,'==='],[[7],[3,'check']],[1,1]])
Z([3,'btn examination'])
Z(z[52])
Z([3,'margin-left: 0'])
Z([a,[3,'./examination?fanActivityItemId\x3d'],z[75][2]])
Z([3,'报名审核'])
Z([1,1])
Z([[7],[3,'isIphoneX']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_18=true;
var x=['./pages/fansClub/pages/user/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["activity-item"]=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var b=x[0]+':activity-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',47,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,48,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',49,e,s,gg)
var cF=_oz(z,50,e,s,gg)
_(fE,cF)
_(xC,fE)
}
var hG=_mz(z,'navigator',['class',51,'hoverClass',1,'url',2],[],e,s,gg)
var oH=_mz(z,'image',['class',54,'mode',1,'src',2],[],e,s,gg)
_(hG,oH)
var cI=_n('view')
_rz(z,cI,'class',57,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',58,e,s,gg)
var aL=_oz(z,59,e,s,gg)
_(lK,aL)
_(cI,lK)
var tM=_n('view')
var eN=_oz(z,60,e,s,gg)
_(tM,eN)
_(cI,tM)
var bO=_n('view')
var xQ=_oz(z,61,e,s,gg)
_(bO,xQ)
var oP=_v()
_(bO,oP)
if(_oz(z,62,e,s,gg)){oP.wxVkey=1
var oR=_n('text')
_rz(z,oR,'class',63,e,s,gg)
var fS=_oz(z,64,e,s,gg)
_(oR,fS)
_(oP,oR)
}
oP.wxXCkey=1
_(cI,bO)
var oJ=_v()
_(cI,oJ)
if(_oz(z,65,e,s,gg)){oJ.wxVkey=1
var cT=_n('view')
var hU=_oz(z,66,e,s,gg)
_(cT,hU)
_(oJ,cT)
}
else{oJ.wxVkey=2
var oV=_n('view')
var cW=_n('text')
_rz(z,cW,'class',67,e,s,gg)
var oX=_oz(z,68,e,s,gg)
_(cW,oX)
_(oV,cW)
var lY=_n('text')
var aZ=_oz(z,69,e,s,gg)
_(lY,aZ)
_(oV,lY)
_(oJ,oV)
}
oJ.wxXCkey=1
_(hG,cI)
_(oB,hG)
var oD=_v()
_(oB,oD)
if(_oz(z,70,e,s,gg)){oD.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',71,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,72,e,s,gg)){e2.wxVkey=1
var x5=_mz(z,'navigator',['class',73,'hoverClass',1,'url',2],[],e,s,gg)
var o6=_oz(z,76,e,s,gg)
_(x5,o6)
_(e2,x5)
}
var f7=_mz(z,'navigator',['class',77,'hoverClass',1,'url',2],[],e,s,gg)
var c8=_oz(z,80,e,s,gg)
_(f7,c8)
_(t1,f7)
var b3=_v()
_(t1,b3)
if(_oz(z,81,e,s,gg)){b3.wxVkey=1
var h9=_mz(z,'navigator',['class',82,'hoverClass',1,'url',2],[],e,s,gg)
var o0=_oz(z,85,e,s,gg)
_(h9,o0)
_(b3,h9)
}
var o4=_v()
_(t1,o4)
if(_oz(z,86,e,s,gg)){o4.wxVkey=1
var cAB=_mz(z,'navigator',['class',87,'hoverClass',1,'style',2,'url',3],[],e,s,gg)
var oBB=_oz(z,91,e,s,gg)
_(cAB,oBB)
_(o4,cAB)
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(oD,t1)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var tCR=e_[x[0]].j
var eDR=_n('fans-navigation')
_rz(z,eDR,'navigationText',0,e,s,gg)
_(r,eDR)
var bER=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oFR=_mz(z,'button',['catchtap',3,'class',1],[],e,s,gg)
var xGR=_n('image')
_rz(z,xGR,'src',5,e,s,gg)
_(oFR,xGR)
_(bER,oFR)
var oHR=_n('view')
_rz(z,oHR,'class',6,e,s,gg)
var fIR=_oz(z,7,e,s,gg)
_(oHR,fIR)
_(bER,oHR)
var cJR=_n('view')
_rz(z,cJR,'class',8,e,s,gg)
var hKR=_oz(z,9,e,s,gg)
_(cJR,hKR)
_(bER,cJR)
_(r,bER)
var oLR=_n('view')
_rz(z,oLR,'class',10,e,s,gg)
var oNR=_n('view')
_rz(z,oNR,'class',11,e,s,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,12,e,s,gg)){lOR.wxVkey=1
var aPR=_mz(z,'text',['bindtap',13,'class',1,'data-name',2],[],e,s,gg)
var tQR=_oz(z,16,e,s,gg)
_(aPR,tQR)
_(lOR,aPR)
}
var eRR=_mz(z,'text',['bindtap',17,'class',1,'data-name',2],[],e,s,gg)
var bSR=_oz(z,20,e,s,gg)
_(eRR,bSR)
_(oNR,eRR)
lOR.wxXCkey=1
_(oLR,oNR)
var oTR=_n('view')
_rz(z,oTR,'class',21,e,s,gg)
var xUR=_n('view')
_rz(z,xUR,'hidden',22,e,s,gg)
var fWR=_v()
_(xUR,fWR)
var cXR=function(oZR,hYR,c1R,gg){
var l3R=_v()
_(c1R,l3R)
var a4R=_oz(z,26,oZR,hYR,gg)
var t5R=_gd(x[0],a4R,e_,d_)
if(t5R){
var e6R=_1z(z,25,oZR,hYR,gg) || {}
var cur_globalf=gg.f
l3R.wxXCkey=3
t5R(e6R,e6R,l3R,gg)
gg.f=cur_globalf
}
else _w(a4R,x[0],1,956)
return c1R
}
fWR.wxXCkey=2
_2z(z,23,cXR,e,s,gg,fWR,'item','index','{{item.fanActivityItemId}}')
var oVR=_v()
_(xUR,oVR)
if(_oz(z,27,e,s,gg)){oVR.wxVkey=1
var b7R=_n('view')
_rz(z,b7R,'class',28,e,s,gg)
var o8R=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(b7R,o8R)
var x9R=_n('view')
var o0R=_oz(z,31,e,s,gg)
_(x9R,o0R)
_(b7R,x9R)
_(oVR,b7R)
}
oVR.wxXCkey=1
_(oTR,xUR)
var fAS=_n('view')
_rz(z,fAS,'hidden',32,e,s,gg)
var hCS=_v()
_(fAS,hCS)
var oDS=function(oFS,cES,lGS,gg){
var tIS=_v()
_(lGS,tIS)
var eJS=_oz(z,36,oFS,cES,gg)
var bKS=_gd(x[0],eJS,e_,d_)
if(bKS){
var oLS=_1z(z,35,oFS,cES,gg) || {}
var cur_globalf=gg.f
tIS.wxXCkey=3
bKS(oLS,oLS,tIS,gg)
gg.f=cur_globalf
}
else _w(eJS,x[0],1,1387)
return lGS
}
hCS.wxXCkey=2
_2z(z,33,oDS,e,s,gg,hCS,'item','index','{{item.fanActivityItemId}}')
var cBS=_v()
_(fAS,cBS)
if(_oz(z,37,e,s,gg)){cBS.wxVkey=1
var xMS=_n('view')
_rz(z,xMS,'class',38,e,s,gg)
var oNS=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(xMS,oNS)
var fOS=_n('view')
var cPS=_oz(z,41,e,s,gg)
_(fOS,cPS)
_(xMS,fOS)
_(cBS,xMS)
}
cBS.wxXCkey=1
_(oTR,fAS)
_(oLR,oTR)
var cMR=_v()
_(oLR,cMR)
if(_oz(z,42,e,s,gg)){cMR.wxVkey=1
var hQS=_mz(z,'view',['class',43,'style',1],[],e,s,gg)
var oRS=_oz(z,45,e,s,gg)
_(hQS,oRS)
_(cMR,hQS)
}
cMR.wxXCkey=1
_(r,oLR)
var cSS=_mz(z,'fans-tabbar',['active',92,'isIphoneX',1],[],e,s,gg)
_(r,cSS)
_ic(x[1],e_,x[0],e,s,r,gg);
tCR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_18";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/index.wxml'] = [$gwx29_XC_18, './pages/fansClub/pages/user/index.wxml'];else __wxAppCode__['pages/fansClub/pages/user/index.wxml'] = $gwx29_XC_18( './pages/fansClub/pages/user/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/fansClub/pages/user/index.wxss'] = setCssToHead([[2,"./pages/fansClub/pages/_base.wxss"],"body{-webkit-flex-direction:column;flex-direction:column;height:100vh}\n.",[1],"header,body{display:-webkit-flex;display:flex}\n.",[1],"header{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#000;-webkit-flex:none;flex:none;-webkit-flex-direction:column;flex-direction:column;height:",[0,332],";padding:",[0,49]," 0 ",[0,46],";position:relative;width:100%}\n.",[1],"header .",[1],"header-bg{height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"header .",[1],"avatar{border:",[0,4]," solid #fff;border-radius:50%;height:",[0,132],";width:",[0,132],"}\n.",[1],"header .",[1],"avatar wx-image{height:100%;width:100%}\n.",[1],"header .",[1],"nickname{font-size:",[0,34],";font-weight:700;height:",[0,48],";line-height:",[0,48],";margin-top:",[0,14],"}\n.",[1],"header .",[1],"role{color:#aaa;font-size:",[0,26],";height:",[0,37],";line-height:",[0,37],";margin-top:",[0,2],"}\n.",[1],"body{-webkit-flex:1;flex:1;padding:0 ",[0,35]," ",[0,98],";position:relative}\n.",[1],"body .",[1],"tabs-bar{font-size:0;height:",[0,100],";line-height:",[0,100],"}\n.",[1],"body .",[1],"tabs-bar wx-text{color:#90969e;display:inline-block;font-size:",[0,30],";font-weight:700;margin:0 ",[0,20],";position:relative;text-align:center}\n.",[1],"body .",[1],"tabs-bar wx-text.",[1],"underline::after{border-top:",[0,5]," solid transparent;bottom:",[0,0],";content:\x22\x22;display:inline-block;left:0;margin:0 auto;position:absolute;right:0;width:",[0,80],";z-index:10}\n.",[1],"body .",[1],"tabs-bar wx-text.",[1],"active{color:#333}\n.",[1],"body .",[1],"tabs-bar wx-text.",[1],"active.",[1],"underline::after{border-color:#ff3c42}\n.",[1],"body .",[1],"activity-list{padding-bottom:",[0,60],"}\n.",[1],"body .",[1],"activity-list .",[1],"activity-item{background-color:#fff;border-radius:",[0,8],";box-shadow:0 6px 30px 0 rgba(0,0,0,.1);margin:",[0,36]," 0;padding:",[0,30],";position:relative}\n.",[1],"body .",[1],"activity-list .",[1],"task-status{border-radius:",[0,12]," 0 ",[0,24]," 0;color:#fff;font-size:",[0,24],";left:0;line-height:",[0,52],";position:absolute;text-align:center;top:0;width:",[0,152],"}\n.",[1],"body .",[1],"activity-list .",[1],"task-status.",[1],"task-status-102{background-color:#fb8c00}\n.",[1],"body .",[1],"activity-list .",[1],"task-status.",[1],"task-status-104{background-color:#00dca0}\n.",[1],"body .",[1],"activity-list .",[1],"task-status.",[1],"task-status-106{background-color:#fa4b4f}\n.",[1],"body .",[1],"activity-list .",[1],"info{display:-webkit-flex;display:flex;font-size:0}\n.",[1],"body .",[1],"activity-list .",[1],"poster{background-color:#f2f2f2;border-radius:",[0,4],";-webkit-flex:0 0 auto;flex:0 0 auto;height:",[0,252],";margin-right:",[0,30],";width:",[0,180],"}\n.",[1],"body .",[1],"activity-list .",[1],"desc{-webkit-flex:0 1 auto;flex:0 1 auto}\n.",[1],"body .",[1],"activity-list .",[1],"desc wx-view{color:#90969e;font-size:",[0,26],";line-height:",[0,37],";margin-bottom:",[0,3],"}\n.",[1],"body .",[1],"activity-list .",[1],"desc .",[1],"title{color:#000;font-size:",[0,30],";font-weight:600;line-height:",[0,48],";margin-bottom:",[0,11],"}\n.",[1],"body .",[1],"activity-list .",[1],"desc .",[1],"title .",[1],"type{background-color:rgba(255,211,197,.2);border:",[0,2]," solid #ff6c3d;border-radius:",[0,10],";color:#ff6c3d;display:inline-block;font-size:",[0,22],";height:",[0,26],";line-height:",[0,26],";margin-right:",[0,18],";padding:",[0,6]," ",[0,18],";position:relative;text-align:center;top:",[0,-5],"}\n.",[1],"body .",[1],"activity-list .",[1],"desc .",[1],"limit{color:#ff6c3d}\n.",[1],"body .",[1],"activity-list .",[1],"desc .",[1],"seat-num{display:inline-block;margin-left:",[0,13],"}\n.",[1],"body .",[1],"activity-list .",[1],"buttons{margin-top:",[0,30],";overflow:auto}\n.",[1],"body .",[1],"activity-list .",[1],"btn{background-color:#fff;border:",[0,1]," solid #ff3c42;border-radius:",[0,30],";box-sizing:border-box;color:#ff3c42;float:right;font-size:",[0,24],";height:",[0,60],";line-height:",[0,60],";margin-left:",[0,14],";padding:0;text-align:center;width:",[0,144],"}\n.",[1],"body .",[1],"no-activity{position:absolute}\n.",[1],"body .",[1],"floating-tips{background:#ff3c42;border-radius:",[0,16],";bottom:",[0,128],";box-shadow:0 ",[0,10]," ",[0,54]," 0 rgba(255,60,66,.18);color:#fff;font-size:",[0,26],";height:",[0,88],";left:",[0,114],";line-height:",[0,88],";padding:0 ",[0,22],";position:absolute}\n.",[1],"body .",[1],"floating-tips::after{border:",[0,12]," solid transparent;border-top-color:#ff3c42;content:\x22\x22;display:inline-block;left:",[0,60],";position:absolute;top:",[0,88],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/fansClub/pages/user/index.wxss:1:1649)",{path:"./pages/fansClub/pages/user/index.wxss"});
}