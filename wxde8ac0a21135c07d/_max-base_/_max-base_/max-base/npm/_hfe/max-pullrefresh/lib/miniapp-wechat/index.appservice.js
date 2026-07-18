$gwx100_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx100_XC_12 || [];
function gz$gwx100_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx100_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx100_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx100_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'onRestore'])
Z([[7],[3,'className']])
Z([[7],[3,'refresherBackGround']])
Z([[7],[3,'refresherStyle']])
Z([[2,'!'],[[7],[3,'isNone']]])
Z([1,100])
Z([[7],[3,'triggered']])
Z([3,'width: 100%; height: 400px;'])
Z([[7],[3,'isDefault']])
})(__WXML_GLOBAL__.ops_cached.$gwx100_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx100_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx100_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx100_XC_12=true;
var x=['./max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx100_XC_12_1()
var cSE=_mz(z,'scroll-view',['scrollY',-1,'bindrefresherabort',0,'bindrefresherpulling',1,'bindrefresherrefresh',1,'bindrefresherrestore',2,'class',3,'refresherBackground',4,'refresherDefaultStyle',5,'refresherEnabled',6,'refresherThreshold',7,'refresherTriggered',8,'style',9],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,11,e,s,gg)){oTE.wxVkey=1
}
var lUE=_n('slot')
_(cSE,lUE)
oTE.wxXCkey=1
_(r,cSE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx100_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx100_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.wxml'] = [$gwx100_XC_12, './max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.wxml'] = $gwx100_XC_12( './max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.js";define("max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{triggered:!1,refresherStyle:"black",isDefault:!1,isNone:!1},properties:{className:{type:String,value:""},refreshType:{type:String,value:"system"},refresh:{type:Boolean,value:!1},refresherBackGround:{type:String,value:"white"},onRefresh:{type:Function,value:null}},options:{multipleSlots:!0},attached:function(){},observers:{refreshType:function(e){"none"!==e?"system"!==e&&(this.setData({refresherStyle:"none"}),"default"===e&&this.setData({isDefault:!0})):this.setData({isNone:!0})}},methods:{onPulling:function(){},onRefresh:function(){this.setData({triggered:!0}),this.triggerEvent("onRefresh")},onRestore:function(e){console.log("onRestore:",e)},restore:function(){this.setData({triggered:!1})},onAbort:function(e){console.log("onAbort",e)}}});
},{isPage:false,isComponent:true,currentFile:'max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.js'});require("max-base/npm/_hfe/max-pullrefresh/lib/miniapp-wechat/index.js");