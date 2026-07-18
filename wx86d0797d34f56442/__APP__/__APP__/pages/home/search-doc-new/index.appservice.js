$gwx_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_56 || [];
function gz$gwx_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'floorData']],[3,'findDoctorEntranceList']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_56=true;
var x=['./pages/home/search-doc-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_56_1()
var cWO=_v()
_(r,cWO)
if(_oz(z,0,e,s,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/search-doc-new/index.wxml'] = [$gwx_XC_56, './pages/home/search-doc-new/index.wxml'];else __wxAppCode__['pages/home/search-doc-new/index.wxml'] = $gwx_XC_56( './pages/home/search-doc-new/index.wxml' );
	;__wxRoute = "pages/home/search-doc-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/search-doc-new/index.js";define("pages/home/search-doc-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../login/util")),t=(require("../../../util/util"),require("../../../util/miniReport").miniReport),o=requirePlugin("loginPlugin");Component({options:{},properties:{recommendedDoctorFloorNewData:{type:Object,value:function(){return{}}},floorId:{type:Number||String,value:function(){return""}}},data:{floorData:{}},lifetimes:{attached:function(){var e,t,o,r;this.setData({floorData:(null===(e=this.properties)||void 0===e||null===(t=e.recommendedDoctorFloorNewData)||void 0===t?void 0:t.recommendedDoctorFloorNewData)||{}}),console.log("propertiesproperties",null===(o=this.properties)||void 0===o||null===(r=o.recommendedDoctorFloorNewData)||void 0===r?void 0:r.recommendedDoctorFloorNewData)}},methods:{handleClickJumpHospitalDetail:function(r){try{var i,n,a,l,u=(this.properties||{}).floorId,d=((null==r||null===(i=r.currentTarget)||void 0===i||null===(n=i.dataset)||void 0===n?void 0:n.item)||{}).title,s=r.currentTarget.dataset.index,c=JSON.stringify({floorid:String(u),tab_name:d,tabPos:String(s),openid:wx.getStorageSync("openid"),user_pin:o.getPtPin(),touchstone_expids:[null===(a=this.data)||void 0===a||null===(l=a.floorData)||void 0===l?void 0:l.buriedStr]});console.log("=====pvData",c,s),t("click",{eid:"MInternetHospitalXCX_Home_FindDoctorTab",eparam:c,ext:{event_name:"找医生楼层科室/医院tab点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",event_param:c}})}catch(e){console.log("-----",e)}console.log("-----",r);var p=r.currentTarget.dataset.item.jumpUrl;setTimeout((function(){e.default.configurePositionJump(p,"")}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/search-doc-new/index.js'});require("pages/home/search-doc-new/index.js");