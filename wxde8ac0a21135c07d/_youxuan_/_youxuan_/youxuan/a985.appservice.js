$gwx38_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_54 || [];
function gz$gwx38_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMvReport'])
Z([1,true])
Z([3,'onSwitchVillageMode'])
Z([3,'version-switch-content'])
Z(z[1])
Z([3,'https://p0.meituan.net/ingee/1b54f376c9039674f2870d96abf94efe244.png'])
Z([[9],[[8],'width',[1,'20rpx']],[[8],'height',[1,'20rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_54=true;
var x=['./youxuan/a985.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_54_1()
var c22=_mz(z,'gfdd',['noData',-1,'bind:mvReport',0,'isOnlyTriggerEvent',1],[],e,s,gg)
var h32=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var o42=_mz(z,'aebi',['isBlockImg',4,'src',1,'webpConf',2],[],e,s,gg)
_(h32,o42)
_(c22,h32)
_(r,c22)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/a985.wxml'] = [$gwx38_XC_54, './youxuan/a985.wxml'];else __wxAppCode__['youxuan/a985.wxml'] = $gwx38_XC_54( './youxuan/a985.wxml' );
	;__wxRoute = "youxuan/a985";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/a985.js";define("youxuan/a985.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./7ef8.js").Component,c=require("./1838.js"),o=c(require("./8fba.js")),i=c(require("./b232.js")),t=require("./b8a1.js")(e),n={confirmTitle:"您正在使用美团优选极简版，是否切回标准版？",confirmBID:{mv:"b_youxuan_sc8y1cko_mv",clickOkMc:"b_youxuan_qh8o90iz_mc",clickCancelMc:"b_youxuan_pf1mkyoe_mc"},confirmText:"暂不切回",cancelText:"切回标准版"},r={confirmTitle:"您正在使用美团优选标准版，是否开启极简版？",confirmBID:{mv:"b_youxuan_w1l1c5my_mv",clickOkMc:"b_youxuan_j6ao9ptg_mc",clickCancelMc:"b_youxuan_m7spmsla_mc"},confirmText:"暂不开启",cancelText:"开启极简版"};t({properties:{customStyle:String},data:{versionName:"极简版",confirmTitle:"",confirmBID:{mv:"",clickOkMc:"",clickCancelMc:""},confirmText:"",cancelText:""},lifetimes:{attached:function(){var e=o.default.isHitVillage();this.setData({versionName:e?"极简版":"标准版"})}},methods:{onMvReport:function(){this.mvReporter("b_youxuan_baxzv873_mv")},mvReporter:function(e){i.default.$lxLog.mv(e,{display_version:o.default.getVillagerVersionMode()})},mcReporter:function(e){i.default.$lxLog.mc(e,{display_version:o.default.getVillagerVersionMode()})},onSwitchVillageMode:function(){var e=this;this.mcReporter("b_youxuan_baxzv873_mc");var c=o.default.isHitVillage()?n:r,t=c.confirmBID.clickOkMc,a=c.confirmBID.clickCancelMc;this.mvReporter(c.confirmBID.mv),i.default.page().confirm({message:c.confirmTitle,showCancel:!0,textCancel:c.cancelText,textOK:c.confirmText,confirmColor:"gradient(106deg, #FEE34D 0%, #FFCF4D 100%)",cancelColor:"#DBDBDB",customContentStyle:"color: #191919; font-weight: 500; font-size: 36rpx; max-width: 552rpx",ok:function(){e.mcReporter(a)},cancel:function(){e.mcReporter(t),o.default.manualSwitchVersion({version:o.default.getVillagerVersionMode(),from:"home-header-versionSwitch-component"})}})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/a985.js'});require("youxuan/a985.js");