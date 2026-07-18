$gwx14_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_6 || [];
function gz$gwx14_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'navigationLink'])
Z([3,'bottom-navigation-item'])
Z([[7],[3,'index']])
Z([a,[3,'width:'],[[2,'/'],[1,100],[[6],[[7],[3,'list']],[3,'length']]],[3,'%; height: '],[[7],[3,'height']],[3,'rpx; ']])
Z([3,'heightFix'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'width: auto; height: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_6=true;
var x=['./lancer-async/components/bottom-navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_6_1()
var o6=_v()
_(r,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'style',3],[],h9,c8,gg)
var lCB=_mz(z,'image',['mode',5,'src',1,'style',2],[],h9,c8,gg)
_(oBB,lCB)
_(o0,oBB)
return o0
}
o6.wxXCkey=4
_2z(z,0,f7,e,s,gg,o6,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/bottom-navigation/index.wxml'] = [$gwx14_XC_6, './lancer-async/components/bottom-navigation/index.wxml'];else __wxAppCode__['lancer-async/components/bottom-navigation/index.wxml'] = $gwx14_XC_6( './lancer-async/components/bottom-navigation/index.wxml' );
	;__wxRoute = "lancer-async/components/bottom-navigation/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/bottom-navigation/index.js";define("lancer-async/components/bottom-navigation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),e=require("../../../utils/find-page.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r="b_group_ay2jorm7_mv",n="b_group_ay2jorm7_mc";Component({properties:{width:{type:Number,value:750},height:{type:Number,value:140},zIndex:{type:Number,value:0},list:Array,lancer:Object},ready:function(){this.reportMV()},methods:{navigationLink:function(t){var i=t.currentTarget.dataset.index,e=this.data.list[i]||{},r=e.path,n=e.navigateType,d=void 0===n?"navigateTo":n;this.reportMC(i,!0),r&&a[d]({url:r,fail:function(){a.switchTab({url:r,fail:function(){a.hideLoading(),a.hideToast(),a.showToast({title:"跳转失败",icon:"none",duration:1500})}})}})},reportMV:function(){var t=this.getCid();(this.data.list||[]).map((function(t,e){var a=t.tabId;i.lxSDK.moduleView(r,{tab_index:e,tab_id:a})}),{cid:t,category:"group"})},reportMC:function(a){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],d=this.getCid(),o=this.data.list,s=o[a]||{},u=s.tabId;if(r){var p=(0,e.findPage)(this);i.lxSDK.setTagWithCtx(p,"group",t({},d,{bid:n,tab_id:u,tab_index:a}))}i.lxSDK.moduleClick(n,{tab_id:u,tab_index:a},{cid:d,category:"group"})},getCid:function(){if(this.cid)return this.cid;var t=this.data.lancer,i=(t&&t.getPageInfo&&t.getPageInfo()||{}).cid;return this.cid=i,this.cid}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/bottom-navigation/index.js'});require("lancer-async/components/bottom-navigation/index.js");