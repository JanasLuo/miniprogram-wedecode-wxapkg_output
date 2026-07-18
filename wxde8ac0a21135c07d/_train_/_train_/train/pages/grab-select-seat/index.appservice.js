$gwx97_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_53 || [];
function gz$gwx97_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'allSeats']])
Z([3,'index'])
Z([3,'selectSeat'])
Z([3,'seat-item'])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'item']],[3,'supportStudent']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_53=true;
var x=['./train/pages/grab-select-seat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_53_1()
var c1K=_v()
_(r,c1K)
var o2K=function(a4K,l3K,t5K,gg){
var b7K=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],a4K,l3K,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,5,a4K,l3K,gg)){o8K.wxVkey=1
}
o8K.wxXCkey=1
_(t5K,b7K)
return t5K
}
c1K.wxXCkey=2
_2z(z,0,o2K,e,s,gg,c1K,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = [$gwx97_XC_53, './train/pages/grab-select-seat/index.wxml'];else __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = $gwx97_XC_53( './train/pages/grab-select-seat/index.wxml' );
	;__wxRoute = "train/pages/grab-select-seat/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-select-seat/index.js";define("train/pages/grab-select-seat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/storage")),a=e(require("../../utils/owlPage")),s=require("../../common/types"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,a.default)({data:{allSeats:[],canReset:!1},onLoad:function(e){var a=e.seats?e.seats:[],i="true"===e.isStudent,n=t.default.get(s.INDEX_STORE.ALL_SELECT_TYPES)||[];a.length>0&&n.forEach((function(e){-1!==a.indexOf(e.seatTypeName)&&(e.isChecked=!0)})),this.setData({allSeats:n,canReset:n.filter((function(e){return e.isChecked})).length>0,isStudent:i})},selectSeat:function(e){var t=e.currentTarget.dataset.index,a=this.data.allSeats;a[t].isChecked=!a[t].isChecked,this.setData({allSeats:a,canReset:a.filter((function(e){return e.isChecked})).length>0})},reset:function(){if(this.data.canReset){var e=this.data.allSeats;e.forEach((function(e){e.isChecked=!1})),this.setData({allSeats:e,canReset:!1})}},confirm:function(){t.default.set("/train/seatsSelected",this.data.allSeats.filter((function(e){return e.isChecked}))),i.navigateBack()}},n);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-select-seat/index.js'});require("train/pages/grab-select-seat/index.js");