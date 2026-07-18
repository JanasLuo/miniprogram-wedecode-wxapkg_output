$gwx29_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_0 || [];
function gz$gwx29_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-container'])
Z([3,'search one-px-border-bottom'])
Z([3,'onBlur'])
Z([3,'onConfirm'])
Z([3,'onFocus'])
Z([3,'onInput'])
Z([3,'search'])
Z([3,'search-input'])
Z([3,'请输入手机号'])
Z([3,'number'])
Z([[7],[3,'searchText']])
Z([3,'search-icon'])
Z([3,'prefix'])
Z([3,'https://s0.pipi.cn/wxapp/images/fansclub/search.png'])
Z([3,'onClear'])
Z([3,'search-text'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'isSearchBoxEmpty']],[1,true]],[1,'搜索'],[1,'清空']]])
Z([[2,'&&'],[[7],[3,'isSearchBoxEmpty']],[[2,'!'],[[7],[3,'isSearching']]]])
Z([3,'switchTab'])
Z([3,'header-tabs-container'])
Z([a,[3,'header-tab '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'all']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'all']],[1,'underline'],[1,'']]])
Z([3,'all'])
Z([a,[3,'全部（'],[[2,'||'],[[7],[3,'allCount']],[1,0]],[3,'）']])
Z([[2,'==='],[[7],[3,'needSignUp']],[1,'0']])
Z([a,z[20][1],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'sign']],[1,'active'],[1,'']],z[20][3],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'sign']],[1,'underline'],[1,'']]])
Z([3,'sign'])
Z([a,[3,'已签到（'],[[2,'||'],[[7],[3,'signCount']],[1,0]],z[22][3]])
Z([a,z[20][1],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'comment']],[1,'active'],[1,'']],z[20][3],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[1,'comment']],[1,'underline'],[1,'']]])
Z([3,'comment'])
Z([a,[3,'已写影评（'],[[2,'||'],[[7],[3,'commentCount']],[1,0]],z[22][3]])
Z([3,'attendance'])
Z([[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isSearchBoxEmpty']]],[[7],[3,'isSearching']]],[1,'margin-top: 144rpx'],[1,'']])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([3,'attendance-item one-px-border-bottom'])
Z([3,'attendance-item-avatar'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'attendance-item-content text-ellipsis'])
Z([3,'attendance-item-user'])
Z([3,'attendance-item-name text-ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'userName']]])
Z([3,'attendance-item-num'])
Z([a,[3,'（ '],[[6],[[7],[3,'item']],[3,'seatNum']],[3,'人）']])
Z([3,'attendance-item-mobile'])
Z([a,[[6],[[7],[3,'item']],[3,'phoneNum']]])
Z([3,'attendance-item-detail'])
Z([3,'attendance-item-title'])
Z([3,'报名理由：'])
Z([3,'attendance-item-reason text-ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'reason']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]],[1,'onOpenComment'],[1,'']])
Z([3,'attendance-item-status'])
Z(z[37])
Z([[6],[[7],[3,'item']],[3,'userName']])
Z(z[33])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]])
Z([3,'https://s0.pipi.cn/wxapp/images/comment.png'])
Z([a,[3,'status-'],[[6],[[7],[3,'item']],[3,'status']]])
Z([a,[[6],[[7],[3,'item']],[3,'statusDesc']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'no-activity'])
Z([3,'empty-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/fansclub/empty.png'])
Z([a,[[2,'?:'],[[2,'||'],[[7],[3,'isSearching']],[[2,'!'],[[7],[3,'isSearchBoxEmpty']]]],[1,'没有匹配的用户'],[1,'到场影迷还在路上，稍安勿躁哦']],[3,'~']])
Z([[7],[3,'showComment']])
Z(z[28])
Z([3,'comment-content'])
Z([3,'comment-content-score'])
Z([3,'comment-content-score-img'])
Z([[7],[3,'toastImg']])
Z([3,'comment-content-score-text'])
Z([a,[[7],[3,'toastUserName']]])
Z([3,'margin-left:6rpx'])
Z([3,'评'])
Z([3,'comment-content-score-star'])
Z([[12],[[6],[[7],[3,'format']],[3,'getCommentArray']],[[5],[[7],[3,'toastScore']]]])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'star'])
Z([3,'https://s0.pipi.cn/wxapp/images/star-full.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0.5]])
Z(z[78])
Z([3,'https://s0.pipi.cn/wxapp/images/star-half2.png'])
Z(z[78])
Z([3,'https://s0.pipi.cn/wxapp/images/star-empty.png'])
Z([3,'display:inline-block;font-size:30rpx;margin-left:4rpx'])
Z([a,[[7],[3,'toastScore']]])
Z([3,'分'])
Z([3,'comment-content-text'])
Z([a,[[7],[3,'toastContent']]])
Z([3,'onCloseComment'])
Z([3,'comment-content-close'])
Z([3,'关闭'])
Z([[7],[3,'showExport']])
Z([[7],[3,'activityId']])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_0=true;
var x=['./pages/fansClub/pages/activity/attendance.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_0_1()
var oD=e_[x[0]].j
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var oJ=_mz(z,'fans-input',['catch:blur',2,'catch:confirm',1,'catch:focus',2,'catch:input',3,'confirmType',4,'containerClass',5,'placeholder',6,'type',7,'value',8],[],e,s,gg)
var lK=_mz(z,'image',['class',11,'slot',1,'src',2],[],e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var tM=_oz(z,16,e,s,gg)
_(aL,tM)
_(cI,aL)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,17,e,s,gg)){oH.wxVkey=1
var eN=_mz(z,'view',['catchtap',18,'class',1],[],e,s,gg)
var oP=_mz(z,'view',['class',20,'data-tab',1],[],e,s,gg)
var xQ=_oz(z,22,e,s,gg)
_(oP,xQ)
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,23,e,s,gg)){bO.wxVkey=1
var oR=_mz(z,'view',['class',24,'data-tab',1],[],e,s,gg)
var fS=_oz(z,26,e,s,gg)
_(oR,fS)
_(bO,oR)
}
var cT=_mz(z,'view',['class',27,'data-tab',1],[],e,s,gg)
var hU=_oz(z,29,e,s,gg)
_(cT,hU)
_(eN,cT)
bO.wxXCkey=1
_(oH,eN)
}
oH.wxXCkey=1
_(r,hG)
var oV=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var oX=_v()
_(oV,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_n('view')
_rz(z,o4,'class',34,t1,aZ,gg)
var x5=_mz(z,'image',['class',35,'mode',1,'src',2],[],t1,aZ,gg)
_(o4,x5)
var o6=_n('view')
_rz(z,o6,'class',38,t1,aZ,gg)
var f7=_n('view')
_rz(z,f7,'class',39,t1,aZ,gg)
var c8=_n('view')
_rz(z,c8,'class',40,t1,aZ,gg)
var h9=_oz(z,41,t1,aZ,gg)
_(c8,h9)
_(f7,c8)
var o0=_n('view')
_rz(z,o0,'class',42,t1,aZ,gg)
var cAB=_oz(z,43,t1,aZ,gg)
_(o0,cAB)
_(f7,o0)
_(o6,f7)
var oBB=_n('view')
_rz(z,oBB,'class',44,t1,aZ,gg)
var lCB=_oz(z,45,t1,aZ,gg)
_(oBB,lCB)
_(o6,oBB)
var aDB=_n('view')
_rz(z,aDB,'class',46,t1,aZ,gg)
var tEB=_n('view')
_rz(z,tEB,'class',47,t1,aZ,gg)
var eFB=_oz(z,48,t1,aZ,gg)
_(tEB,eFB)
_(aDB,tEB)
var bGB=_n('view')
_rz(z,bGB,'class',49,t1,aZ,gg)
var oHB=_oz(z,50,t1,aZ,gg)
_(bGB,oHB)
_(aDB,bGB)
_(o6,aDB)
_(o4,o6)
var xIB=_mz(z,'view',['catchtap',51,'class',1,'data-img',2,'data-name',3,'data-userid',4],[],t1,aZ,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,56,t1,aZ,gg)){oJB.wxVkey=1
var fKB=_n('image')
_rz(z,fKB,'src',57,t1,aZ,gg)
_(oJB,fKB)
}
var cLB=_n('text')
_rz(z,cLB,'class',58,t1,aZ,gg)
var hMB=_oz(z,59,t1,aZ,gg)
_(cLB,hMB)
_(xIB,cLB)
oJB.wxXCkey=1
_(o4,xIB)
_(e2,o4)
return e2
}
oX.wxXCkey=2
_2z(z,32,lY,e,s,gg,oX,'item','index','{{item.userId}}')
var cW=_v()
_(oV,cW)
if(_oz(z,60,e,s,gg)){cW.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',61,e,s,gg)
var cOB=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(oNB,cOB)
var oPB=_n('view')
var lQB=_oz(z,64,e,s,gg)
_(oPB,lQB)
_(oNB,oPB)
_(cW,oNB)
}
cW.wxXCkey=1
_(r,oV)
var fE=_v()
_(r,fE)
if(_oz(z,65,e,s,gg)){fE.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',66,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',67,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',68,e,s,gg)
var bUB=_mz(z,'image',['class',69,'src',1],[],e,s,gg)
_(eTB,bUB)
var oVB=_n('view')
_rz(z,oVB,'class',71,e,s,gg)
var xWB=_oz(z,72,e,s,gg)
_(oVB,xWB)
var oXB=_n('text')
_rz(z,oXB,'style',73,e,s,gg)
var fYB=_oz(z,74,e,s,gg)
_(oXB,fYB)
_(oVB,oXB)
_(eTB,oVB)
var cZB=_n('view')
_rz(z,cZB,'class',75,e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,77,o4B,c3B,gg)){t7B.wxVkey=1
var e8B=_mz(z,'image',['class',78,'src',1],[],o4B,c3B,gg)
_(t7B,e8B)
}
else if(_oz(z,80,o4B,c3B,gg)){t7B.wxVkey=2
var b9B=_mz(z,'image',['class',81,'src',1],[],o4B,c3B,gg)
_(t7B,b9B)
}
else{t7B.wxVkey=3
var o0B=_mz(z,'image',['class',83,'src',1],[],o4B,c3B,gg)
_(t7B,o0B)
}
t7B.wxXCkey=1
return l5B
}
h1B.wxXCkey=2
_2z(z,76,o2B,e,s,gg,h1B,'item','index','')
var xAC=_n('view')
_rz(z,xAC,'style',85,e,s,gg)
var oBC=_oz(z,86,e,s,gg)
_(xAC,oBC)
_(cZB,xAC)
var fCC=_oz(z,87,e,s,gg)
_(cZB,fCC)
_(eTB,cZB)
_(tSB,eTB)
var cDC=_n('view')
_rz(z,cDC,'class',88,e,s,gg)
var hEC=_oz(z,89,e,s,gg)
_(cDC,hEC)
_(tSB,cDC)
var oFC=_mz(z,'view',['catchtap',90,'class',1],[],e,s,gg)
var cGC=_oz(z,92,e,s,gg)
_(oFC,cGC)
_(tSB,oFC)
_(aRB,tSB)
_(fE,aRB)
}
var cF=_v()
_(r,cF)
if(_oz(z,93,e,s,gg)){cF.wxVkey=1
var oHC=_mz(z,'fans-export',['activityId',94,'type',1],[],e,s,gg)
_(cF,oHC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = [$gwx29_XC_0, './pages/fansClub/pages/activity/attendance.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = $gwx29_XC_0( './pages/fansClub/pages/activity/attendance.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/fansClub/pages/activity/attendance.wxss'] = setCssToHead([[2,"./pages/fansClub/pages/_base.wxss"],"body{background-color:#fff}\n.",[1],"header-container{position:fixed;top:0;width:",[0,750],";z-index:1}\n.",[1],"header-tabs-container{background-color:#fff;border-bottom:",[0,1]," solid rgba(183,189,196,.3);color:#666;display:-webkit-flex;display:flex;font-size:",[0,30],";height:",[0,100],";-webkit-justify-content:space-around;justify-content:space-around;line-height:",[0,95],";padding-left:",[0,10],";position:relative;width:100%}\n.",[1],"header-tab{display:inline-block;font-weight:700;margin:0 ",[0,35],";min-width:",[0,90],";padding-bottom:0;padding-top:",[0,4],";position:relative;text-align:center;white-space:nowrap}\n.",[1],"header-tab.",[1],"underline::after{border-top:",[0,5]," solid transparent;bottom:",[0,0],";content:\x22\x22;display:inline-block;left:0;margin:0 auto;position:absolute;right:0;width:",[0,80],";z-index:10}\n.",[1],"header-tab.",[1],"active{color:#ff3c42}\n.",[1],"header-tab.",[1],"active.",[1],"underline::after{border-color:#ff3c42}\n.",[1],"search{-webkit-align-items:center;align-items:center;background-color:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,154],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,29]," ",[0,28]," ",[0,36]," ",[0,30],";width:",[0,750],"}\n.",[1],"search .",[1],"search-input{border-radius:",[0,36],";height:",[0,72],";width:",[0,606],"!important}\n.",[1],"search .",[1],"search-icon{height:",[0,32],";margin-right:",[0,17],";width:",[0,32],"}\n.",[1],"search .",[1],"search-text{color:#ff3c42;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],"}\n.",[1],"attendance{margin-top:",[0,254],";overflow:hidden;padding-left:",[0,33],";padding-right:",[0,36],"}\n.",[1],"attendance-item{-webkit-align-items:stretch;align-items:stretch;border-bottom-color:rgba(183,189,196,.3);display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,24],";padding-bottom:",[0,22],";position:relative}\n.",[1],"attendance-item-status{display:-webkit-flex;display:flex;-webkit-flex:none;flex:none;padding-top:",[0,8],"}\n.",[1],"attendance-item-status wx-image{height:",[0,26],";margin-right:",[0,8],";width:",[0,29],"}\n.",[1],"attendance-item-status wx-text{font-size:",[0,26],"}\n.",[1],"attendance-item-status .",[1],"status-1{color:#00cb94}\n.",[1],"attendance-item-status .",[1],"status-0{color:#90969e}\n.",[1],"attendance-item-status .",[1],"status-3{color:#faaf00}\n.",[1],"attendance-item-avatar{-webkit-align-self:center;align-self:center;border-radius:50%;-webkit-flex:none;flex:none;height:",[0,72],";margin-right:",[0,24],";width:",[0,72],"}\n.",[1],"attendance-item-content{-webkit-flex:1;flex:1;font-size:0;width:",[0,606],"}\n.",[1],"attendance-item-mobile{font-size:",[0,28],";height:",[0,33],";line-height:",[0,33],"}\n.",[1],"attendance-item-user{display:-webkit-flex;display:flex;font-size:0;height:",[0,42],";line-height:",[0,42],";margin-bottom:",[0,1],"}\n.",[1],"attendance-item-user .",[1],"attendance-item-name,.",[1],"attendance-item-user .",[1],"attendance-item-num{font-size:",[0,30],";font-weight:500}\n.",[1],"attendance-item-user .",[1],"attendance-item-num{-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"attendance-item-detail{display:-webkit-flex;display:flex}\n.",[1],"attendance-item-reason,.",[1],"attendance-item-title{font-size:",[0,26],";height:",[0,37],";line-height:",[0,37],"}\n.",[1],"attendance-item-title{-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"attendance-item-reason{color:#848494}\n.",[1],"attendance-item .",[1],"sign{color:#00d59b}\n.",[1],"attendance-item .",[1],"enroll,.",[1],"attendance-item .",[1],"ticket{color:#848494}\n.",[1],"attendance-item .",[1],"commented{color:#faaf00}\n.",[1],"attendance .",[1],"no-activity{color:#333;font-size:",[0,30],";left:",[0,-20],";margin-top:",[0,400],";position:relative;text-align:center;top:",[0,-100],"}\n.",[1],"comment{background:rgba(0,0,0,.7);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:6000}\n.",[1],"comment-content{background:#fff;border-radius:",[0,24],";box-sizing:border-box;font-size:0;left:50%;position:fixed;text-align:center;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,612],"}\n.",[1],"comment-content-score{height:",[0,84],";padding:",[0,48]," ",[0,36]," 0;text-align:left}\n.",[1],"comment-content-score-img{border-radius:50%;float:left;height:",[0,72],";width:",[0,72],"}\n.",[1],"comment-content-score-text{font-size:",[0,30],";margin:",[0,4]," 0 0 ",[0,96],"}\n.",[1],"comment-content-score-star{color:#faaf00;font-size:",[0,24],";margin:",[0,4]," 0 0 ",[0,96],"}\n.",[1],"comment-content-text{font-size:",[0,26],";line-height:",[0,37],";min-height:",[0,200],";padding:",[0,8]," ",[0,36]," ",[0,50],";text-align:left}\n.",[1],"comment-content-close{border-top:",[0,1]," solid rgba(183,189,196,.4);color:#ff3c42;font-size:",[0,32],";height:",[0,100],";line-height:",[0,100],";margin-top:",[0,-12],";text-align:center}\n.",[1],"star{display:inline-block;height:",[0,24],";margin-right:",[0,8],";width:",[0,24],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/fansClub/pages/activity/attendance.wxss:1:1649)",{path:"./pages/fansClub/pages/activity/attendance.wxss"});
}