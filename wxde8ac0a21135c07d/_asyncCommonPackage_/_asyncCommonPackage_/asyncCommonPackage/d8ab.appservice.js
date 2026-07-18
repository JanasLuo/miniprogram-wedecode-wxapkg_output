$gwx42_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_71 || [];
function gz$gwx42_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'||'],[[7],[3,'guideImg']],[[7],[3,'defaultImg']]])
Z([[9],[[8],'width',[1,'397rpx']],[[8],'height',[1,'136rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_71=true;
var x=['./asyncCommonPackage/d8ab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_71_1()
var xU6=_v()
_(r,xU6)
if(_oz(z,0,e,s,gg)){xU6.wxVkey=1
var oV6=_mz(z,'aebi',['isBlockImg',-1,'src',1,'webpConf',1],[],e,s,gg)
_(xU6,oV6)
}
xU6.wxXCkey=1
xU6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/d8ab.wxml'] = [$gwx42_XC_71, './asyncCommonPackage/d8ab.wxml'];else __wxAppCode__['asyncCommonPackage/d8ab.wxml'] = $gwx42_XC_71( './asyncCommonPackage/d8ab.wxml' );
	;__wxRoute = "asyncCommonPackage/d8ab";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/d8ab.js";define("asyncCommonPackage/d8ab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./1838.js"),a=require("./24f9.js"),o=i(e().yx_req("./b232.js"));e().yx_req("./b8a1.js")(t),(0,a.defineComponent)({properties:{top:{type:Number,value:0},guideImg:{type:String,value:""},externalStyle:{type:String,value:""},cid:String},data:{show:!0,autoCloseTime:3e3,timer:null,hideTimer:null,hide:!1,defaultImg:"https://img.meituan.net/groceryapi/71e5044642a5e912278a8d45765cc4dd7011201.png"},lifetimes:{attached:function(){o.default.$lxLog.mv("b_youxuan_txculqzo_mv",{cid:this.data.cid}),this.autoClose()},detached:function(){clearTimeout(this.data.timer),clearTimeout(this.data.hideTimer)}},methods:{autoClose:function(){var e=this,t=this.data.timer,i=this.data.autoCloseTime;clearTimeout(t),t=setTimeout((function(){e.close()}),i)},manualClose:function(){o.default.$lxLog.mc("b_youxuan_ss48ez2g_mc"),this.close()},close:function(){var e=this;this.data.hide||this.setData({hide:!0},(function(){clearTimeout(e.data.hideTimer),e.data.hideTimer=setTimeout((function(){e.setData({show:!1})}),1e3)}))}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/d8ab.js'});require("asyncCommonPackage/d8ab.js");