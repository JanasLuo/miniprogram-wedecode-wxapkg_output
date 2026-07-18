$gwx69_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_16 || [];
function gz$gwx69_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFloating']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_16=true;
var x=['./pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_16_1()
var xKG=_v()
_(r,xKG)
if(_oz(z,0,e,s,gg)){xKG.wxVkey=1
}
xKG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.wxml'] = [$gwx69_XC_16, './pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.wxml'] = $gwx69_XC_16( './pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.js";define("pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component.js"),i=require("../../../utils"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),o=require("../../../common/zw-report"),a=function(t){if(t&&t.__esModule)return t;var i={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(i[e]=t[e]);return i.default=t,i}(require("../../../common/stream-constants"));new t.JDComponent({behaviors:[e.default],properties:{list:Object,query:Object,pageId:String},data:{showFloating:!1,timeFinish:!1,countTime:null,duration:1e4,mpmConfig:{},mpmStyle:{},timeObj:{},timeShow:!1},attached:function(){},ready:function(){this.loadMpmConfig(),this.getCountTime()},detached:function(){},methods:{loadMpmConfig:function(){console.log("countdownFloating loadMpmConfig: ",this.data);var t=this.data.list,i=t.returnPtag,e=void 0===i?"":i,o=t.bgImg,a=void 0===o?"":o,n={floorId:t.floorId,name:t.name,status:0,message:""};this.data.mpmConfig={returnPtag:e},this.data.mpmStyle={bgImg:a||"https://img14.360buyimg.com/imagetools/jfs/t1/126516/37/28130/26612/625fa3bcEed7f8db3/d5e17c321f5ec36e.png"},this.setData({mpmConfig:this.data.mpmConfig,mpmStyle:this.data.mpmStyle}),this._emitComponentEvent(n)},getCountTime:function(){var t=(this.data.query||{}).counttime,i=void 0===t?0:t;i>0&&(this.data.countTime=Number(i),this.setData({countTime:this.data.countTime,duration:10*this.data.countTime,showFloating:!0}),this.reportExpo())},progressEnd:function(t){this.setData({timeFinish:!0})},clickFloating:function(){this.data.timeFinish&&((0,i.clickPtag)(this.data.mpmConfig.returnPtag),wx.navigateBack())},reportExpo:function(){(0,o.ZwReportExpo)({pageId:a.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_countDown_Expo",eparam:{floorid:this.data.list.floorId,id:this.data.pageId}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.js'});require("pages/marketing/glb/components/jdc-countdownFloating/skin1/jdc-countdownFloating.js");