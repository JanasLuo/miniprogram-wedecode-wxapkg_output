$gwx_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_35 || [];
function gz$gwx_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'floor-header'])
Z([[7],[3,'isShowSubTitle']])
Z([[6],[[7],[3,'tipObj']],[3,'rightText']])
Z([[6],[[7],[3,'tipObj']],[3,'rightList']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_35=true;
var x=['./pages/home/common-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_35_1()
var oPJ=_n('view')
_rz(z,oPJ,'class',0,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,1,e,s,gg)){fQJ.wxVkey=1
}
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,2,e,s,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(oPJ,hSJ)
if(_oz(z,3,e,s,gg)){hSJ.wxVkey=1
}
fQJ.wxXCkey=1
cRJ.wxXCkey=1
hSJ.wxXCkey=1
_(r,oPJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/common-guide/index.wxml'] = [$gwx_XC_35, './pages/home/common-guide/index.wxml'];else __wxAppCode__['pages/home/common-guide/index.wxml'] = $gwx_XC_35( './pages/home/common-guide/index.wxml' );
	;__wxRoute = "pages/home/common-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/common-guide/index.js";define("pages/home/common-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../login/util")),t=require("../../../util/miniReport").miniReport;Component({options:{},properties:{tipObj:{type:Object,value:function(){return{}}},tipAction:{type:Number,value:function(){return 1}},isShowSubTitle:{type:Boolean,value:function(){return!1}}},data:{},lifetimes:{},methods:{selectTip:function(e){},rightLabelClick:function(e){var t=e.target.dataset.item;this.triggerEvent("selectTip",t)},rightLinkClick:function(i){var n,r,o,a=this.data.tipObj,p=a.rightLink,s=a.rightText;"全部中心"===s?(n="MInternetHospitalXCX_Home_MoreCenter",r="全部中心",o="215394",r="搜索框"):"全部科室"===s?(n="MInternetHospitalXCX_Home_MoreDep",r="全部科室",o="215408",r="全部科室"):"全部医院"===s&&(n="MInternetHospitalXCX_Home_MoreHospital",r="全部医院",o="215410",r="全部医院"),t("click",{eid:n,pname:r,ext:{id:o,module:"首页",event_name:r,view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",click_type:1,is_order:"是",sku_position:"否",first_version:"1.1.0",lastest_version:"1.1.0",responsor:"shiqi3"}}),e.default.navigateToH5({page:p})}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/common-guide/index.js'});require("pages/home/common-guide/index.js");