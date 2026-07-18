$gwx69_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_14 || [];
function gz$gwx69_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'nav']],[[6],[[7],[3,'nav']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_14=true;
var x=['./pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_14_1()
var tGG=_v()
_(r,tGG)
if(_oz(z,0,e,s,gg)){tGG.wxVkey=1
}
tGG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.wxml'] = [$gwx69_XC_14, './pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.wxml'] = $gwx69_XC_14( './pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-bottomnav/skin_3060/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.js";define("pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(t[a]=r[a])}return t},e=require("../../../../../../bases/component.js"),r=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),a=require("../../../common/zw-report"),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("../../../common/stream-constants")),n=require("../../../api.js"),i=require("../../../../../../common/fe_report/drasdk.js"),s=getApp();new e.JDComponent({behaviors:[r.default],properties:{list:Object,query:Object,pageId:String},data:{hidden:!1,nav:[]},attached:function(){s.event.emit("market:component:loadBottomNav",{}),this.loadData()},methods:{loadData:function(){var e=this;(0,i.draCustomInitReport)({opId:70});var r=this.data.list,a=r.list,o=void 0===a?[]:a,s=[],d={floorId:r.floorId,name:r.name,status:0,message:""};o.forEach(function(t){t.openBi&&s.push({type:"advertGroup",id:t.advertId,mapTo:t.advertId})}),s&&s.length>0?(0,n.getAdvertGroupList)(s).then(function(r){var a=[];if(r&&r.data){var n=[];Object.keys(r.data).forEach(function(t){var e=r.data[t].list;if(e){var a=e.filter(function(t){return t.name&&t.link&&t.pictureUrl});if(a&&0!=a.length){var o=a[0];n[t]={url:o.link,icon:o.pictureUrl,name:o.name,checkedIcon:o.desc}}}}),o.forEach(function(t){t.openBi?n[t.advertId]&&a.push(n[t.advertId]):a.push(t)}),e.setData({nav:a}),e.listErrorReport(a)}else e.setData({nav:o}),e.listErrorReport(o);0===o.length&&0===a.length?e._emitComponentEvent(t({},d,{status:1,message:"数据不足"})):e._emitComponentEvent(d)}).catch(function(){e.setData({nav:o}),e.listErrorReport(o),0===o.length?e._emitComponentEvent(t({},d,{status:1,message:"数据不足"})):e._emitComponentEvent(d)}):(this.setData({nav:o}),this.listErrorReport(o),0===o.length?this._emitComponentEvent(t({},d,{status:1,message:"数据不足"})):this._emitComponentEvent(d))},listErrorReport:function(t){t.length<5&&(0,i.draCustomErrorReport)({opId:70,pageId:this.data.pageId,floorId:this.data.list.floorId,message:"底部导航配置个数不足5个"})},onTapNav:function(t){var e=t.currentTarget.dataset,r=e.url,a=void 0===r?"":r,o=e.index,n=void 0===o?0:o;this.reportNavClick({url:a,click_pos:n+1}),this.$goto(a,{channel:this.data.query.channel})},reportNavClick:function(t){var e=t.url,r=void 0===e?"":e,n=t.click_pos,i=void 0===n?"":n;(0,a.ZwReportClick)({pageId:o.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_bottomNav_Click",eparam:{url:r,click_pos:String(i),channel:this.data.query.channel||"",id:this.data.pageId}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.js'});require("pages/marketing/glb/components/jdc-bottomnav/skin_3060/index.js");