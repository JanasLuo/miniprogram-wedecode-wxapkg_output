$gwx18_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_27 || [];
function gz$gwx18_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([[2,'||'],[[2,'!='],[[7],[3,'index']],[1,1]],[[7],[3,'isShowShareTab']]])
Z([3,'turnPage'])
Z([3,'coupon_navbar_tab'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'couponLength']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_27=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_27_1()
var bGI=_v()
_(r,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_v()
_(fKI,hMI)
if(_oz(z,2,oJI,xII,gg)){hMI.wxVkey=1
var oNI=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-item',3],[],oJI,xII,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,7,oJI,xII,gg)){cOI.wxVkey=1
}
cOI.wxXCkey=1
_(hMI,oNI)
}
hMI.wxXCkey=1
return fKI
}
bGI.wxXCkey=2
_2z(z,0,oHI,e,s,gg,bGI,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'] = [$gwx18_XC_27, './pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'] = $gwx18_XC_27( './pages/my_pages/coupon_jd/components/coupon-tab/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-tab/index.js";define("pages/my_pages/coupon_jd/components/coupon-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),t=require("../../common/reportManager"),a={props:{currentPage:{type:Number},couponLength:{type:Array},allDataLoaded:{type:Boolean},mode:{type:String}},store:function(){return{state:{tabList:["待使用","可赠送","已使用","已过期"],isShowShareTab:!1},actions:{}}},data:{},computed:{},created:function(){},methods:{turnMode:function(){this.$emit("emitEvent",{eventName:"turnMode",param:"normal"==this.mode?"manage":"normal"})},turnPage:function(e){if(this.allDataLoaded){var a=e.currentTarget.dataset,n=a.index,o=a.item;(0,t.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_couponTab",eparam:{tab_name:o}}),this.$emit("emitEvent",{eventName:"turnPage",param:{index:n}})}}}};new e.WqComponent(a,"coupon-tab");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-tab/index.js'});require("pages/my_pages/coupon_jd/components/coupon-tab/index.js");