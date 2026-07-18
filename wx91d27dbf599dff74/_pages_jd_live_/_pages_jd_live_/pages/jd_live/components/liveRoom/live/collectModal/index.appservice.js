$gwx83_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_24 || [];
function gz$gwx83_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'collect-modal'])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,1]],[[2,'==='],[[7],[3,'status']],[1,2]]])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_24=true;
var x=['./pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_24_1()
var b5F=_n('view')
_rz(z,b5F,'class',0,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,1,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,2,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(r,b5F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = [$gwx83_XC_24, './pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = $gwx83_XC_24( './pages/jd_live/components/liveRoom/live/collectModal/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/collectModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/collectModal/index.js";define("pages/jd_live/components/liveRoom/live/collectModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../self_npm/miniprogram-computed/index")),n=require("../../../../utils/util");new t.JDComponent({behaviors:[e.default],properties:{couponData:{type:Object,value:{}},live:{type:Object,value:{}},status:{type:Number,value:0},errorMsg:{type:String,value:""}},data:{time:5},computed:{timeSlot:function(t){var e=t.couponData,o=e.couponStartTime,a=e.couponEndTime,i=new Date(Number(o)),r=new Date(Number(a));return(0,n.formatDate)(i,"YYYY.MM.DD")+"-"+(0,n.formatDate)(r,"YYYY.MM.DD")},limit:function(t){var e=t.couponData,n=e.discountType,o=e.couponQuota;return 1===Number(n)?"无门槛":o}},observers:{status:function(){this.timeInterval&&this.$clearInterval(this.timeInterval),this.setData({time:5}),this.countDown()}},lifetimes:{created:function(){this.timeInterval=null},detached:function(){this.timeInterval&&this.$clearInterval(this.timeInterval)}},methods:{collectCoupon:function(){var t=this.data.couponData,e=t.couponId,n=t.couponType;this.triggerEvent("collect",{couponId:e,couponType:n})},close:function(){var t=this.data.couponData.couponId;this.triggerEvent("close",{couponId:t}),this.$clearInterval(this.timeInterval)},countDown:function(){var t=this;this.timeInterval=this.$setInterval(function(){var e=t.data.time;e>1?t.setData({time:e-1}):t.close()},1e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/collectModal/index.js'});require("pages/jd_live/components/liveRoom/live/collectModal/index.js");