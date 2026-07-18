$gwx_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_46 || [];
function gz$gwx_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_46=true;
var x=['./pages/home/home-kangyi/default/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_46_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-kangyi/default/index.wxml'] = [$gwx_XC_46, './pages/home/home-kangyi/default/index.wxml'];else __wxAppCode__['pages/home/home-kangyi/default/index.wxml'] = $gwx_XC_46( './pages/home/home-kangyi/default/index.wxml' );
	;__wxRoute = "pages/home/home-kangyi/default/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-kangyi/default/index.js";define("pages/home/home-kangyi/default/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../../login/util")),o=require("../../../../util/util"),i=require("../../../../api/index.js"),a=require("../../../../util/miniReport").miniReport;Component({properties:{config:{type:Object},hyEntry:{type:String,value:""}},data:{oneFloor:[],twoFloor:[]},lifetimes:{attached:function(){this.queryAceAdverts()}},methods:{getFloorGroup:function(e){var t={},r=[];try{for(var o=0;o<e.length;o++){var i=e[o],a=parseInt(((i.comment||[])[0]||"rowNo#1").split("#")[1]);if(t[a])for(var n=0;n<r.length;n++){var u=r[n];if(u.rowNo==a){u.data.push(i);break}}else r.push({rowNo:a,data:[i]}),t[a]=i}r.sort((function(e,t){return e.rowNo-t.rowNo}))}catch(t){r=e}return r},queryAceAdverts:function(){var e=this;i.requestApi("queryAceAdvertsThrough",{ids:this.data.config.adv},"POST").then((function(r){if(console.log("advertsInfo",r),0==r.code&&r.data.advertGroupList&&r.data.advertGroupList.length>0){var o=(r.data.advertGroupList[0]||{}).list||[];o=o.map((function(e,r){return t(t({},e),{},{index:r})}));var i=e.getFloorGroup(o);console.log("list",i),e.setData({list:i})}}))},linkTo:function(e){var t=e.currentTarget.dataset,i=t.pos,n=t.link;a("click",{eid:"MInternetHospitalXCX_Home_FeverClick",ext:{event_name:"发热门诊楼层点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",click_type:1,is_order:"否",sku_position:"否",pos:i}});var u=this.data.hyEntry,s=(0,o.addEntryParam)(n,u);setTimeout((function(){r.default.configurePositionJump(s,"")}),300)}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-kangyi/default/index.js'});require("pages/home/home-kangyi/default/index.js");