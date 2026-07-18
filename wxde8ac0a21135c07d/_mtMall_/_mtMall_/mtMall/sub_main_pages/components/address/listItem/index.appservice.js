$gwx96_XC_159=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_159 || [];
function gz$gwx96_XC_159_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_159_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_159_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_159_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSelect'])
Z([3,'item-wrap'])
Z([3,'address-info'])
Z([3,'h-center user-info'])
Z([[6],[[7],[3,'itemData']],[3,'recipient_name']])
Z([[6],[[7],[3,'itemData']],[3,'showAreaCode']])
Z([[6],[[7],[3,'itemData']],[3,'addressCheckTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_159_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_159_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_159=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_159=true;
var x=['./mtMall/sub_main_pages/components/address/listItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_159_1()
var c76B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o86B=_n('view')
_rz(z,o86B,'class',2,e,s,gg)
var a06B=_n('view')
_rz(z,a06B,'class',3,e,s,gg)
var tA7B=_v()
_(a06B,tA7B)
if(_oz(z,4,e,s,gg)){tA7B.wxVkey=1
}
var eB7B=_v()
_(a06B,eB7B)
if(_oz(z,5,e,s,gg)){eB7B.wxVkey=1
}
tA7B.wxXCkey=1
eB7B.wxXCkey=1
_(o86B,a06B)
var l96B=_v()
_(o86B,l96B)
if(_oz(z,6,e,s,gg)){l96B.wxVkey=1
}
l96B.wxXCkey=1
_(c76B,o86B)
_(r,c76B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_159";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_159();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/sub_main_pages/components/address/listItem/index.wxml'] = [$gwx96_XC_159, './mtMall/sub_main_pages/components/address/listItem/index.wxml'];else __wxAppCode__['mtMall/sub_main_pages/components/address/listItem/index.wxml'] = $gwx96_XC_159( './mtMall/sub_main_pages/components/address/listItem/index.wxml' );
	;__wxRoute = "mtMall/sub_main_pages/components/address/listItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/sub_main_pages/components/address/listItem/index.js";define("mtMall/sub_main_pages/components/address/listItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../components/address/utils/util.js"),s=e(require("../utils/mix.js"));Component({behaviors:[s.default],properties:{addressInfo:{type:Object,default:{},observer:"addressInfoObserver"},addressIndex:{type:Number,default:-1},activeAddressViewId:{type:String,default:""},supIntPhone:{type:Boolean,default:!1}},data:{itemData:{}},methods:{addressInfoObserver:function(e){var t=this.properties.supIntPhone,a=e.address_admin_list||[],s=e.address_name||"",d=e.house_number||"",i=a.reduce((function(e,t){var a=t.name,s=t.level_info,d=(void 0===s?{}:s).level;return d>=r.AdminLevel.PROVINCE&&d<=r.AdminLevel.TOWNSHIP?a===e.trim()?e:"".concat(e).concat(a," "):""}),"");e.displayContent="".concat(i).concat(s).concat(d);var n=e.phoneInterCode||"",o=t&&n&&!(0,r.isChineseAreaCode)(n);e.showAreaCode=o,e.displayAreaCode="(".concat(n,")"),this.setData({itemData:e})},onSelect:function(){this.triggerEvent("select",this.data.itemData)},onDel:function(){var e=this.data.itemData;this.triggerEvent("delete",{addressViewId:e.address_view_id,index:this.data.addressIndex,isDefault:e.default||e.defaultAddress})},onModify:function(){var e=this.data.itemData;this.triggerEvent("modify",{addressViewId:e.address_view_id})},onDefault:function(){var e=this;return a(t().mark((function a(){var r,s,d,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.data.itemData,s=r.address_view_id,d=r.default,i=r.addressAllowUse,e.triggerEvent("setDefault",{addressViewId:s,isDefault:d,addressAllowUse:i});case 2:case"end":return t.stop()}}),a)})))()}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/sub_main_pages/components/address/listItem/index.js'});require("mtMall/sub_main_pages/components/address/listItem/index.js");