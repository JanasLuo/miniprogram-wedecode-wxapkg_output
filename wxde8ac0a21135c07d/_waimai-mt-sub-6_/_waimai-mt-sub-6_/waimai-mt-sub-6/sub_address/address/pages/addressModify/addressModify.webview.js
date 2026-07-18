$gwx71_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_15 || [];
function gz$gwx71_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'appType']])
Z([[7],[3,'LOADINGIMG']])
Z([3,'努力加载中...'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'error']]])
Z([3,'errorListener'])
Z([3,'您的网络不给力，请稍后再试'])
Z([3,'page-container'])
Z([[7],[3,'isWXmp']])
Z([3,'true'])
Z([3,'onActionBarClick'])
Z([3,'background:#fff'])
Z([3,'修改收货信息'])
Z([3,'center'])
Z(z[10])
Z([3,'新增地址'])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'addressInfo-container'])
Z([a,[3,'margin-top:'],[[7],[3,'navBarHeight']],[3,'px']])
Z([3,''])
Z(z[21])
Z(z[21])
Z([3,'addresslist-scroll'])
Z([3,'false'])
Z([3,'50'])
Z(z[21])
Z([3,'0'])
Z(z[28])
Z(z[25])
Z(z[25])
Z(z[25])
Z(z[26])
Z([[7],[3,'tipShown']])
Z([3,'tips'])
Z([3,'tips-img'])
Z([3,'https://p0.meituan.net/travelcube/8c9140067906330b81e4dee14741d977390.png'])
Z([3,'tips-text'])
Z([a,[3,' '],[[7],[3,'tipShown']],[3,' ']])
Z([[6],[[7],[3,'addressListResponse']],[3,'curr_address']])
Z([[6],[[7],[3,'addressListResponse']],[3,'enableAddressList']])
Z([3,'onAdd'])
Z([3,'onModify'])
Z([3,'onSelectedAddressInfoChanged'])
Z([1,true])
Z(z[8])
Z([[6],[[7],[3,'addressListResponse']],[3,'tip']])
Z([[6],[[7],[3,'addressListResponse']],[3,'disableAddressList']])
Z([3,'showCannotChangeDialog'])
Z([1,false])
Z([3,'confirm-btn'])
Z([3,'modifySubmit'])
Z([[2,'?:'],[[7],[3,'comfirmText']],[1,'修改提交中'],[1,'确认修改']])
Z([[2,'!=='],[[7],[3,'checkedAddressInfo']],[1,null]])
Z([3,'addressModifyBtn'])
Z([3,'cancelBeforeUnload'])
Z([3,'payConfirmSuccess'])
Z([3,'mPayConfirmDialog'])
Z([3,'position:absolute;bottom:100px'])
Z(z[56])
Z([3,'onClickModalBtn'])
Z([3,'知道了'])
Z([3,'mAlertDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_15=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_15_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
var tAM=_mz(z,'LoadingView',['appType',1,'loadImg',1,'message',2],[],e,s,gg)
_(a0L,tAM)
}
else if(_oz(z,4,e,s,gg)){a0L.wxVkey=2
var eBM=_mz(z,'ErrorView',['binderror',5,'message',1],[],e,s,gg)
_(a0L,eBM)
}
else{a0L.wxVkey=3
var bCM=_n('view')
_rz(z,bCM,'class',7,e,s,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,8,e,s,gg)){oDM.wxVkey=1
var xEM=_mz(z,'navBar',['addressStyleIsDone',9,'bindcustomevent',1,'style',2,'title',3,'titleAlign',4],[],e,s,gg)
_(oDM,xEM)
}
else{oDM.wxVkey=2
var oFM=_mz(z,'navBar',['bindcustomevent',14,'rightTxt',1,'style',2,'title',3,'titleAlign',4],[],e,s,gg)
_(oDM,oFM)
}
var fGM=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var cHM=_mz(z,'scroll-view',['bindscroll',21,'bindscrolltolower',1,'bindscrolltoupper',2,'class',3,'enableBackToTop',4,'lowerThreshold',5,'scrollIntoView',6,'scrollLeft',7,'scrollTop',8,'scrollWithAnimation',9,'scrollX',10,'scrollY',11,'upperThreshold',12],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,34,e,s,gg)){hIM.wxVkey=1
var oJM=_n('view')
_rz(z,oJM,'class',35,e,s,gg)
var cKM=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(oJM,cKM)
var oLM=_n('Text')
_rz(z,oLM,'class',38,e,s,gg)
var lMM=_oz(z,39,e,s,gg)
_(oLM,lMM)
_(oJM,oLM)
_(hIM,oJM)
}
var aNM=_n('currentAddressBlockView')
_rz(z,aNM,'addressInfo',40,e,s,gg)
_(cHM,aNM)
var tOM=_mz(z,'AddressListBlockView',['addresslist',41,'bindonAdd',1,'bindonModify',2,'bindonSelectedAddressInfoChanged',3,'enableAddress',4,'isWXmp',5,'tip',6],[],e,s,gg)
_(cHM,tOM)
var ePM=_mz(z,'AddressListBlockView',['addresslist',48,'bindshowCannotChangeDialog',1,'enableAddress',2],[],e,s,gg)
_(cHM,ePM)
hIM.wxXCkey=1
hIM.wxXCkey=3
_(fGM,cHM)
var bQM=_n('view')
_rz(z,bQM,'class',51,e,s,gg)
var oRM=_mz(z,'BtnView',['bindmodifySubmit',52,'btnText',1,'enable',2,'id',3],[],e,s,gg)
_(bQM,oRM)
_(fGM,bQM)
_(bCM,fGM)
var xSM=_mz(z,'PayConfirmDialog',['bindcancelBeforeUnload',56,'bindpayConfirmSuccess',1,'id',2,'style',3],[],e,s,gg)
_(bCM,xSM)
var oTM=_mz(z,'AlertDialog',['bindcancelBeforeUnload',60,'binddidClickBtn',1,'btnText',2,'id',3],[],e,s,gg)
_(bCM,oTM)
oDM.wxXCkey=1
oDM.wxXCkey=3
oDM.wxXCkey=3
_(a0L,bCM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
a0L.wxXCkey=3
a0L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'] = [$gwx71_XC_15, './waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'] = $gwx71_XC_15( './waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxss'] = setCssToHead([[2,"./waimai-mt-sub-6/app.wxss"],"body{height:100vh}\n.",[1],"page-container{background-color:#f0f0f0;display:flex;flex:1;flex-direction:column;flex-wrap:nowrap;height:100%;overflow:\x22hidden\x22}\n.",[1],"addressInfo-container{flex-direction:column;flex-wrap:nowrap;overflow:auto}\n.",[1],"addresslist-scroll{margin-bottom:",[0,160],"}\n.",[1],"tips{background-color:#fff6e6;display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:flex-start;margin-bottom:",[0,12],";min-height:",[0,70],";overflow:hidden;padding-bottom:",[0,20],";padding-top:",[0,20],"}\n.",[1],"tips-img{height:",[0,32],";margin-left:",[0,30],";width:",[0,32],"}\n.",[1],"tips-text{color:#666;flex:1;font-size:",[0,24],";margin-left:",[0,7],";margin-right:",[0,40],"}\n.",[1],"confirm-btn{bottom:",[0,0],";left:",[0,0],";position:absolute;right:",[0,0],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxss:1:3765)",{path:"./waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxss"});
}