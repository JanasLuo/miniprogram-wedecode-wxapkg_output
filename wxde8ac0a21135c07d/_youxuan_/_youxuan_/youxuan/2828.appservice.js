$gwx38_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_16 || [];
function gz$gwx38_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_16=true;
var x=['./youxuan/2828.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_16_1()
var lUL=_v()
_(r,lUL)
if(_oz(z,0,e,s,gg)){lUL.wxVkey=1
}
lUL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/2828.wxml'] = [$gwx38_XC_16, './youxuan/2828.wxml'];else __wxAppCode__['youxuan/2828.wxml'] = $gwx38_XC_16( './youxuan/2828.wxml' );
	;__wxRoute = "youxuan/2828";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/2828.js";define("youxuan/2828.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./7ef8.js").getApp,i=require("./7ef8.js").Component,o=require("./24f9.js"),t=require("./1939.js"),r=require("./6bf5.js"),n=require("./2ed2.js"),a=(require("./b8a1.js")(i),e());(0,o.defineComponent)({propTypes:null,properties:{},data:{route:"",canShow:!1,runingTimer:null},pageLifetimes:{show:function(){var e,i=null==a||null==(e=a.$poi)?void 0:e.getPoiInfo();this.checkShowModal("show",i)},hide:function(){this.clear()}},methods:{catchTouchMove:function(){},checkShowModal:function(i,o){var a,u,s=null==(a=e())||null==(u=a.page())?void 0:u.route;if((0,r.isSupportCloseModal)(s)&&o){var c=o.poiServiceType===t.ServiceType.CLOSE;this.data.canShow!==c&&this.setData({canShow:c}),c&&(n.log.info("[poiClose]:","checkShowModal isShouldShow",i),this.goMain())}},goMain:function(){this.data.runingTimer=setTimeout((function(){a.$router.goto("igrocery://www.grocery.com/main")}),5e3)},clear:function(){this.data.runingTimer&&clearTimeout(this.data.runingTimer),this.data.canShow&&this.setData({canShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/2828.js'});require("youxuan/2828.js");