$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showReport']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./components/reportModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var oLL=_v()
_(r,oLL)
if(_oz(z,0,e,s,gg)){oLL.wxVkey=1
}
oLL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/reportModal/index.wxml'] = [$gwx_XC_19, './components/reportModal/index.wxml'];else __wxAppCode__['components/reportModal/index.wxml'] = $gwx_XC_19( './components/reportModal/index.wxml' );
	;__wxRoute = "components/reportModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/reportModal/index.js";define("components/reportModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(t[a]=s[a])}return t},s=require("../../scripts/utils"),a=(t=s)&&t.__esModule?t:{default:t},i=getApp();i.MovieComponent({properties:{showReport:{type:Boolean,value:!1,observer:function(t){if(t){var e=i.page();this.cid=e.val_cid,this.stats("view","b_movie_ywe3y680_mv",{custom:{business_type:1}},this.cid)}}},reportParam:{type:Object,value:{}},movieId:{type:String,optionalTypes:[null],value:""}},data:{reportReasonList:["政治敏感","恐怖暴力","违法违规","怒骂攻击","淫秽色情","垃圾广告","盗版抄袭","涉未成年人","其它"],selectedIndex:-1},methods:{selectReason:function(t){var e=a.default.safeGet(t,"target.dataset.index",-1);this.setData({selectedIndex:e})},closeReportModal:function(t){!0!==(t||{}).noNeedStats&&this.stats("b_movie_dgjnfvpm_mc",{},this.cid),this.setData({showReport:!1,selectedIndex:-1})},openrule:function(){this.stats("b_movie_z6xuolzz_mc",{},this.cid),this.closeReportModal(),i.goto("https://m.maoyan.com/terms/private?id=privacy_1709779820450")},submit:function(){i.page(),this.data.selectedIndex>=0&&(this.stats("b_movie_6sa3byi4_mc",{movie_id:this.data.movieId,custom:e({reason:this.data.reportReasonList[this.data.selectedIndex]},this.data.reportParam)},this.cid),this.triggerEvent("report",this.data.reportReasonList[this.data.selectedIndex]),this.closeReportModal({noNeedStats:!0}))}}})}();
},{isPage:false,isComponent:true,currentFile:'components/reportModal/index.js'});require("components/reportModal/index.js");