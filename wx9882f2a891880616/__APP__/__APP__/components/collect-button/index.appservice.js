$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([a,[3,'comp-collect-btn-'],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'new-detail']],[1,'new-detail'],[1,'item-detail']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'new-detail']],[1,'50'],[1,'48']])
Z([[2,'?:'],[[7],[3,'isCollected']],[1,'https://gw.alicdn.com/imgextra/i1/O1CN01xGcI4Y1gN8KO25ZjZ_!!6000000004129-2-tps-78-78.png'],[1,'https://gw.alicdn.com/imgextra/i3/O1CN01v3KsUD1sB1F4D667m_!!6000000005727-2-tps-78-78.png']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/collect-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var cT=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hU=_mz(z,'fish-image',['height',2,'src',1,'width',2],[],e,s,gg)
_(cT,hU)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/collect-button/index.wxml'] = [$gwx_XC_3, './components/collect-button/index.wxml'];else __wxAppCode__['components/collect-button/index.wxml'] = $gwx_XC_3( './components/collect-button/index.wxml' );
	;__wxRoute = "components/collect-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/collect-button/index.js";define("components/collect-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[4110],{"Knb/":function(e,t,i){var l=i("kjxa"),n=i("3+UJ");Component({properties:{itemId:{type:String,value:""},isSelf:{type:Boolean,value:!1},isCollected:{type:Boolean,value:!1},numOfCollect:{type:Number,value:0},type:{type:String,value:"new-detail"}},data:{timer:null},methods:{handleCollect:(0,l.P)((function(){if(n.EA.$checkUserLogin())if(this.properties.isSelf)(0,n.CF)("不能收藏自己的宝贝哦~",!0,!1);else{var e=this.properties.isCollected;(0,n.gQ)({itemId:this.data.itemId,isCollected:e}).catch((function(){(0,n.CF)((e?"取消收藏":"收藏")+"失败，再试一次吧",!0,!1)})),this.triggerEvent(e?"onCancelCollect":"onCollect")}else this.triggerEvent("onLogin")}),300)}})}},function(e){e.O(0,[9986,2993],(function(){return"Knb/",e(e.s="Knb/")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'components/collect-button/index.js'});require("components/collect-button/index.js");