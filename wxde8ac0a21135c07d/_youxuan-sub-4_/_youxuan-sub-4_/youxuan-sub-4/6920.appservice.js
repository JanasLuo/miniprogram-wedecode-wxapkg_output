$gwx39_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_63 || [];
function gz$gwx39_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'_show']])
Z([3,'b_youxuan_vx258dtb_mv'])
Z([3,'onMvReport'])
Z([1,true])
Z([3,'closeHint'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/mpe/734eabbd0c41be06434e0077f20dd3ac205.png'])
Z([[9],[[8],'width',[1,'36rpx']],[[8],'height',[1,'36rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_63=true;
var x=['./youxuan-sub-4/6920.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_63_1()
var xC3=_v()
_(r,xC3)
if(_oz(z,0,e,s,gg)){xC3.wxVkey=1
var oD3=_mz(z,'gfdd',['reportImmediately',-1,'bid',1,'bindmvReport',1,'noData',2],[],e,s,gg)
var fE3=_mz(z,'aebi',['catch:tap',4,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(oD3,fE3)
_(xC3,oD3)
}
xC3.wxXCkey=1
xC3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/6920.wxml'] = [$gwx39_XC_63, './youxuan-sub-4/6920.wxml'];else __wxAppCode__['youxuan-sub-4/6920.wxml'] = $gwx39_XC_63( './youxuan-sub-4/6920.wxml' );
	;__wxRoute = "youxuan-sub-4/6920";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/6920.js";define("youxuan-sub-4/6920.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,i=require("./24f9.js"),o=(t().yx_req("./b8a1.js")(e),t());(0,i.defineComponent)({properties:{topExhibitHint:{type:Array},show:{type:Boolean,observer:function(t){var e=this;t&&this.setData({_show:!0},(function(){setTimeout((function(){e.closeHint()}),6e4)}))}}},data:{_show:!1},methods:{onMvReport:function(t){var e;null!=(e=t.detail)&&e.bid&&o.$lxLog.mv(t.detail.bid,t.detail.lxParams||-999)},closeHint:function(){this.triggerEvent("hintClosed"),this.setData({_show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/6920.js'});require("youxuan-sub-4/6920.js");