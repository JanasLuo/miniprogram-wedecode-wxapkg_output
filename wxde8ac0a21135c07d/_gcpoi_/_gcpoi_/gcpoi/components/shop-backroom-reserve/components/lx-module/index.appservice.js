$gwx49_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_49 || [];
function gz$gwx49_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'moduleClick'])
Z([3,'lx-class'])
Z([a,[3,'lx-'],[[2,'||'],[[7],[3,'lxClickBid']],[[7],[3,'lxViewBid']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_49=true;
var x=['./gcpoi/components/shop-backroom-reserve/components/lx-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_49_1()
var o0X=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var lAY=_n('slot')
_(o0X,lAY)
_(r,o0X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/shop-backroom-reserve/components/lx-module/index.wxml'] = [$gwx49_XC_49, './gcpoi/components/shop-backroom-reserve/components/lx-module/index.wxml'];else __wxAppCode__['gcpoi/components/shop-backroom-reserve/components/lx-module/index.wxml'] = $gwx49_XC_49( './gcpoi/components/shop-backroom-reserve/components/lx-module/index.wxml' );
	;__wxRoute = "gcpoi/components/shop-backroom-reserve/components/lx-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/shop-backroom-reserve/components/lx-module/index.js";define("gcpoi/components/shop-backroom-reserve/components/lx-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../npm/@analytics/wechat-sdk/lib/index.js"));Component({externalClasses:["lx-class"],properties:{lxViewBid:{type:String,value:""},lxClickBid:{type:String,value:""},lxExtend:{type:String,value:"{}"},isObserver:{type:Boolean,value:!0},options:{type:Object,value:{}}},lifetimes:{ready:function(){this.data.lxViewBid&&this.moduleView()}},methods:{moduleView:function(){var t=this,i=this.data,l=i.lxClickBid,s=i.lxViewBid,n=i.options;if(1!==this.viewCount&&s)if(this.setLxModule(),this.data.isObserver){var o=this.createIntersectionObserver(this);o.relativeToViewport().observe("#lx-".concat(l||s),(function(i){i.intersectionRatio>0?(t.viewCount=1,e.default.moduleView(s,t._lxExtend,n),o.disconnect()):console.log("组件")}))}else e.default.moduleView(s,this._lxExtend,n)},setLxModule:function(){if(!this._lxExtend)try{var e=this.data.lxExtend;if(-1===e.indexOf("{")){var t=e.split("&"),i={};t&&t.length&&t.forEach((function(e){var t=e.split("=");i[t[0]]=t[1]})),this._lxExtend=i}else e=e.replace(/'/g,'"'),e=JSON.parse(e),this._lxExtend=e}catch(e){console.log("lx-module:",e)}},moduleClick:function(){var t=this.data,i=t.lxClickBid,l=t.options;i&&(this.setLxModule(),e.default.moduleClick(i,this._lxExtend,l),this.triggerEvent("click"))}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/shop-backroom-reserve/components/lx-module/index.js'});require("gcpoi/components/shop-backroom-reserve/components/lx-module/index.js");