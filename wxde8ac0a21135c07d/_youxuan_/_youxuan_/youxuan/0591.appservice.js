$gwx38_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_5 || [];
function gz$gwx38_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'0'])
Z([3,'mvReport'])
Z([1,true])
Z([[2,'==='],[[6],[[7],[3,'bannerData']],[3,'type']],[1,1]])
Z([[6],[[7],[3,'bannerData']],[3,'psdJsonVo']])
Z([3,'bannerTap'])
Z([1,714])
Z(z[5])
Z([3,'newPic'])
Z([[6],[[7],[3,'bannerData']],[3,'pic']])
Z([[9],[[8],'width',[1,'714rpx']],[[8],'height',[1,'140rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_5=true;
var x=['./youxuan/0591.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_5_1()
var oRE=_mz(z,'gfdd',['bid',0,'bindmvReport',1,'noData',1],[],e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,3,e,s,gg)){cSE.wxVkey=1
var oTE=_mz(z,'gjfa',['bannerLayer',4,'bind:tapEvent',1,'contWidth',2],[],e,s,gg)
_(cSE,oTE)
}
else{cSE.wxVkey=2
var lUE=_mz(z,'aebi',['bind:tap',7,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(cSE,lUE)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
cSE.wxXCkey=3
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/0591.wxml'] = [$gwx38_XC_5, './youxuan/0591.wxml'];else __wxAppCode__['youxuan/0591.wxml'] = $gwx38_XC_5( './youxuan/0591.wxml' );
	;__wxRoute = "youxuan/0591";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/0591.js";define("youxuan/0591.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("./7ef8.js").getApp,e=require("./7ef8.js").Component,r=require("./1838.js")(require("./8e21.js")),i=require("./8195.js"),t=require("./b8a1.js")(e),n=a(),u={cid:"c_youxuan_shouye"};t({properties:{bannerData:{type:Object,value:{}}},methods:{buildLxParams:function(){var a=this.data.bannerData,e=a.id,t=void 0===e?-999:e,n=a.name,u=void 0===n?"-999":n,o=a.type,s=void 0===o?0:o,d=a.trafficTrackInfoVO,b=void 0===d?{}:d,c=a.materialTrackInfo,_=void 0===c?{}:c,f=a.skuIds;return(0,r.default)({banner_id:t,banner_name:u,banner_index_id:0,banner_type:s,sku_list:f},(0,i.getCopyLibraryLx)(this.data.bannerData),(0,i.getSubTrafficLx)(_),(0,i.getTrafficLx)(b))},mvReport:function(){n.$lxLog.mv("b_youxuan_zzciz054_mv",this.buildLxParams(),u)},bannerTap:function(a){var e=this.data.bannerData.targetUrl,r=void 0===e?"":e,i=(a.detail||{}).skuId,t=void 0===i?0:i,o={};n.$lxLog.mc("b_youxuan_zzciz054_mc",this.buildLxParams(),u),t&&(o.top_skuid="'"+t+"'",o.skuId=t),r&&n.$router.goto(r,o)}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/0591.js'});require("youxuan/0591.js");