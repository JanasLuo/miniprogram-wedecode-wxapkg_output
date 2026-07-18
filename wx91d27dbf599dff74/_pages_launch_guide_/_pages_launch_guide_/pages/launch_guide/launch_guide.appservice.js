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
Z([[7],[3,'activityId']])
Z([[7],[3,'triggerLaunchErrorCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_0=true;
var x=['./pages/launch_guide/launch_guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_0_1()
var oB=_mz(z,'Jdapp-Launch',['activityId',0,'triggerLaunchErrorCount',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/launch_guide/launch_guide.wxml'] = [$gwx51_XC_0, './pages/launch_guide/launch_guide.wxml'];else __wxAppCode__['pages/launch_guide/launch_guide.wxml'] = $gwx51_XC_0( './pages/launch_guide/launch_guide.wxml' );
	;__wxRoute = "pages/launch_guide/launch_guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/launch_guide/launch_guide.js";define("pages/launch_guide/launch_guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../bases/page.js"),e=require("../../common/request/request.js"),a="http://img14.360buyimg.com/jdphoto/jfs/t1/109410/38/2062/29473/5e0302f8Ef6dd55d3/a103ed1e415314a7.png";new t.JDPage({data:{mainImage:"",hideOpenBtn:!0,hideShoppingBtn:!0,cardTitle:"",cardImg:"",activityId:"",triggerLaunchErrorCount:0},onLoad:function(){var t=this,n=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).activityId;this.customerSwitch=!0,e.request.get({url:"//wq.360buyimg.com/data/ppms/js/ppms.pagev36860.json"}).then(function(e){var a=e.body;a&&a.data&&a.data.length&&a.data.forEach(function(e){e&&"customerGray"==e.key&&"100"!=e.num&&(t.setData({hideOpenBtn:!0}),t.customerSwitch=!1)})}),n?(this.setData({activityId:n}),e.request.get({url:"//wq.360buyimg.com/data/ppms/js/ppms.pagev36866.json"}).then(function(t){var e=t.body;return e&&e.data&&e.data.length?e.data.filter(function(t){return t&&t.activityId==n})[0]:{}}).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.setData({mainImage:e.guideImage||a,hideOpenBtn:!t.customerSwitch||0==e.openBtnSwitch,hideShoppingBtn:0==e.goShoppingBtnSwitch}),e.cardTitle&&t.setData({cardTitle:e.cardTitle}),e.cardImg&&t.setData({cardImg:(0!=e.cardImg.indexOf("http")?"https:":"")+e.cardImg}),t.pageUrl=e.pageUrl}).catch(function(){t.setData({mainImage:a,hideOpenBtn:!1,hideShoppingBtn:!1})})):this.setData({mainImage:a,hideOpenBtn:!1,hideShoppingBtn:!1})},onShow:function(){},onReady:function(){},onHide:function(){},onUnload:function(){},goShopping:function(){this.pageUrl&&this.$goto(this.pageUrl)},showCustomerGuide:function(){this.setData({triggerLaunchErrorCount:this.data.triggerLaunchErrorCount+1})}});
},{isPage:true,isComponent:true,currentFile:'pages/launch_guide/launch_guide.js'});require("pages/launch_guide/launch_guide.js");