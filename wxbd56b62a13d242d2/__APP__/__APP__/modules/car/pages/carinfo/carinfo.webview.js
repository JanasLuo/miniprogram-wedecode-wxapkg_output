$gwx_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_54 || [];
function gz$gwx_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCarInfoPage']])
Z([3,'onReportPageTouch'])
Z([1,true])
Z([3,'#f0f4f9'])
Z(z[2])
Z([3,'车辆信息'])
Z([[7],[3,'showNavBack']])
Z([3,'navBack'])
Z([3,'nav-back'])
Z([3,'back-btn'])
Z([3,'#000'])
Z([3,'left'])
Z([3,'36rpx'])
Z([3,'4rpx'])
Z([a,[3,'wrapper '],[[2,'?:'],[[7],[3,'loading']],[1,'loading'],[1,'']],[3,' '],[[7],[3,'skin']]])
Z([3,'onLoadCarInfoEnd'])
Z([3,'onLoadCarInfoStart'])
Z([3,'onSaveCarInfo'])
Z([[7],[3,'placeholder']])
Z([[7],[3,'defaultValues']])
Z(z[2])
Z([[7],[3,'expandCert']])
Z([[7],[3,'focus']])
Z([3,'carInfo'])
Z([[7],[3,'required']])
Z(z[14][4])
Z([[7],[3,'selectCarModelTrigger']])
Z([[7],[3,'showFillCertChoicesTrigger']])
Z([[7],[3,'pageSrc']])
Z([[7],[3,'violationSpeCfg']])
Z([[7],[3,'wecarId']])
Z([3,'cancelSave'])
Z([3,'drawer'])
Z([[7],[3,'showPopup']])
Z([a,[3,'drawer-content tip '],[[7],[3,'deviceClass']]])
Z([3,'title'])
Z([3,'享受完整权益需补充'])
Z([3,'车辆识别码和发动机号码'])
Z([3,'actions'])
Z([3,'onClickIgnore'])
Z([3,'btn light'])
Z([3,'暂不补充'])
Z([3,'onClickOK'])
Z([3,'btn'])
Z([3,'好的'])
Z([3,'goOcrPage'])
Z([3,'show-ocr-modal-comp'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_54=true;
var x=['./modules/car/pages/carinfo/carinfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_54_1()
var lUCC=_v()
_(r,lUCC)
if(_oz(z,0,e,s,gg)){lUCC.wxVkey=1
var aVCC=_n('view')
_rz(z,aVCC,'bind:touchstart',1,e,s,gg)
var tWCC=_mz(z,'tms-navbar',['backBtnVisible',2,'backgroundColor',1,'customBackBtn',2,'title',3],[],e,s,gg)
var eXCC=_v()
_(tWCC,eXCC)
if(_oz(z,6,e,s,gg)){eXCC.wxVkey=1
var bYCC=_mz(z,'view',['bindtap',7,'class',1,'slot',2],[],e,s,gg)
var oZCC=_mz(z,'tms-arrow',['color',10,'direction',1,'size',2,'width',3],[],e,s,gg)
_(bYCC,oZCC)
_(eXCC,bYCC)
}
eXCC.wxXCkey=1
eXCC.wxXCkey=3
_(aVCC,tWCC)
var x1CC=_n('view')
_rz(z,x1CC,'class',14,e,s,gg)
var o2CC=_mz(z,'carinfo',['bind:load-data-end',15,'bind:load-data-start',1,'bind:save',2,'customPlaceholder',3,'defaultValues',4,'enableViolationSupportTip',5,'expandCert',6,'focus',7,'id',8,'required',9,'skin',10,'triggerSelectCarModel',11,'triggerShowFillCertChoices',12,'usage',13,'violationSpeCfg',14,'wecarId',15],[],e,s,gg)
_(x1CC,o2CC)
_(aVCC,x1CC)
var f3CC=_mz(z,'tms-popup',['control',-1,'bind:on-click-close-icon',31,'id',1,'show',2],[],e,s,gg)
var c4CC=_n('view')
_rz(z,c4CC,'class',34,e,s,gg)
var h5CC=_n('view')
_rz(z,h5CC,'class',35,e,s,gg)
var o6CC=_n('text')
var c7CC=_oz(z,36,e,s,gg)
_(o6CC,c7CC)
_(h5CC,o6CC)
var o8CC=_n('text')
var l9CC=_oz(z,37,e,s,gg)
_(o8CC,l9CC)
_(h5CC,o8CC)
_(c4CC,h5CC)
var a0CC=_n('view')
_rz(z,a0CC,'class',38,e,s,gg)
var tADC=_mz(z,'button',['bindtap',39,'class',1],[],e,s,gg)
var eBDC=_oz(z,41,e,s,gg)
_(tADC,eBDC)
_(a0CC,tADC)
var bCDC=_mz(z,'button',['bindtap',42,'class',1],[],e,s,gg)
var oDDC=_oz(z,44,e,s,gg)
_(bCDC,oDDC)
_(a0CC,bCDC)
_(c4CC,a0CC)
_(f3CC,c4CC)
_(aVCC,f3CC)
_(lUCC,aVCC)
}
var xEDC=_mz(z,'show-ocr-modal',['bind:goOcrPage',45,'id',1],[],e,s,gg)
_(r,xEDC)
lUCC.wxXCkey=1
lUCC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/carinfo/carinfo.wxml'] = [$gwx_XC_54, './modules/car/pages/carinfo/carinfo.wxml'];else __wxAppCode__['modules/car/pages/carinfo/carinfo.wxml'] = $gwx_XC_54( './modules/car/pages/carinfo/carinfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/car/pages/carinfo/carinfo.wxss'] = setCssToHead(["body{background-color:#fff;min-height:100%}\n.",[1],"nav-back{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,68],";-webkit-justify-content:center;justify-content:center;margin-left:",[0,-10],";width:",[0,68],"}\n.",[1],"wrapper{background-color:#f0f4f9;min-height:100vh;overflow:hidden}\n.",[1],"wrapper.",[1],"loading{opacity:0}\n.",[1],"tip{padding:",[0,88]," ",[0,40]," ",[0,40],"}\n.",[1],"tip.",[1],"ipx{padding-bottom:",[0,108],"}\n.",[1],"title{color:#333;font-size:",[0,36],";font-weight:700;line-height:",[0,50],"}\n.",[1],"title \x3e wx-text{display:block;text-align:center}\n.",[1],"actions{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,90],"}\n.",[1],"btn{background-color:rgba(63,132,255,.95);border-radius:",[0,44],";box-sizing:border-box;color:#fff;font-size:",[0,32],";font-weight:700;height:",[0,88],";line-height:",[0,88],";margin:0;padding:0;width:",[0,320],"}\n.",[1],"btn.",[1],"light{background-color:#fff;border:",[0,2]," solid hsla(0,0%,59%,.95);color:#333}\n.",[1],"btn::after{display:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/car/pages/carinfo/carinfo.wxss:1:465)",{path:"./modules/car/pages/carinfo/carinfo.wxss"});
}