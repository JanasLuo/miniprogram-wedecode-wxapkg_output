$gwx51_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_0 || [];
function gz$gwx51_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetchRulesData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_0=true;
var x=['./pages/playyard/activity-rules/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_0_1()
var oD=e_[x[0]].j
var fE=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,fE)
_ic(x[1],e_,x[0],e,s,r,gg);
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = [$gwx51_XC_0, './pages/playyard/activity-rules/index.wxml'];else __wxAppCode__['pages/playyard/activity-rules/index.wxml'] = $gwx51_XC_0( './pages/playyard/activity-rules/index.wxml' );
	;__wxRoute = "pages/playyard/activity-rules/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/activity-rules/index.js";define("pages/playyard/activity-rules/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{rules:[],exception:{type:0}},onLoad:function(){this.fetchRulesData()},fetchRulesData:function(){var e=this;this.loading(!0),t.request().get("/api/group/purchase/activity/rule.json").host("bargain").end().then((function(t){if(!(t&&t.body&&t.body.data&&t.body.data.rule))throw new Error("api/group/purchase/activity/rule.json获取活动规则失败 "+t);e.setData({rules:t.body.data.rule,exception:{type:0}}),e.loading(!1)})).catch((function(t){e.setData({exception:{type:2}}),e.toast("网络请求出错，请稍后重试"),e.reportError(t),e.loading(!1)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/activity-rules/index.js'});require("pages/playyard/activity-rules/index.js");