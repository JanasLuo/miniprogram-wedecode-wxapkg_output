$gwx34_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_1 || [];
function gz$gwx34_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hidden']]])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_1=true;
var x=['./pages/union/component/launch-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_1_1()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/union/component/launch-app/index.wxml'] = [$gwx34_XC_1, './pages/union/component/launch-app/index.wxml'];else __wxAppCode__['pages/union/component/launch-app/index.wxml'] = $gwx34_XC_1( './pages/union/component/launch-app/index.wxml' );
	;__wxRoute = "pages/union/component/launch-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/union/component/launch-app/index.js";define("pages/union/component/launch-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../core/common/request/request"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../core/api/JDReport/JDReport")),a=require("../../core/utils/common.js"),i=(0,a.getIndependentScene)(),n=(0,a.getIndependentReferrerInfo)();console.log("jg---handle-app------------",i,n),Component({data:{hidden:!0,appDetail:{}},properties:{appParameter:{type:Object,default:{}},posTop:{type:Number,default:200},pageId:{type:String,default:""}},pageLifetimes:{show:function(){this.notFirst&&this.setData({hidden:"1069"!=i}),this.notFirst=!0}},ready:function(){"1069"==i&&n&&n.appId&&this.getAppDetail()},methods:{reportFunc:function(e,t){this.logger[e]({eid:t,eparam:{page_sourceid:n.appId,page_id:this.data.pageId}})},launchAppSuccess:function(){this.reportFunc("click","W_jdgwxcx_Back_Floating")},launchAppError:function(){wx.showToast({title:"打开app失败",icon:"error",duration:1500}),this.reportFunc("click","W_jdgwxcx_Back_Floating"),this.setData({hidden:!0})},getAppDetail:function(){var a=this;this.logger=t.default.init();var i=(new Date).getTime();e.request.get({url:"//wq.360buyimg.com/data/ppms/js/ppms.pagev9s067a03q0jrxqlo51qdc.json?_t="+i}).then(function(e){var t=e.body,i=!0,r={};if(t&&t.data&&t.data.length&&t.data[0]&&1==t.data[0].switch){var p=(t.data[0].list||[]).filter(function(e){return e.appid==n.appId});p.length&&(r=p[0],i=!1,a.reportFunc("exposure","W_jdgwxcx_Back_FloatingExpo"))}a.setData({hidden:i,appDetail:r})}).catch(function(){a.setData({hidden:!0})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/union/component/launch-app/index.js'});require("pages/union/component/launch-app/index.js");