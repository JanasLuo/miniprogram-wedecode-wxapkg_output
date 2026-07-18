$gwx59_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_12 || [];
function gz$gwx59_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToCredentials'])
Z([3,'medicine-sign'])
Z([[7],[3,'data']])
Z([3,'item-icon'])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_12=true;
var x=['./sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_12_1()
var lYH=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var aZH=_v()
_(lYH,aZH)
var t1H=function(b3H,e2H,o4H,gg){
var o6H=_mz(z,'image',['class',3,'src',1],[],b3H,e2H,gg)
_(o4H,o6H)
return o4H
}
aZH.wxXCkey=4
_2z(z,2,t1H,e,s,gg,aZH,'item','index','')
_(r,lYH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.wxml'] = [$gwx59_XC_12, './sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.wxml'] = $gwx59_XC_12( './sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.js";define("sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../shangou/adapter/index.js").wxAPI.navigateTo;Component({properties:{data:{type:Array,value:[{text:"药监正品认证(",icon:"https://p0.meituan.net/waimaiwxapp/ea2f10e8f371afa422723537809d7f304852.png"},{text:"平均30分钟送达(",icon:"https://p0.meituan.net/waimaiwxapp/ea2f10e8f371afa422723537809d7f304852.png"},{text:"专业医师服务(",icon:"https://p0.meituan.net/waimaiwxapp/ea2f10e8f371afa422723537809d7f304852.png"}]}},methods:{goToCredentials:function(){e({url:"/pages/web-view/web-view?type=DIRECT&webviewUrl=".concat(encodeURIComponent("https://page.meituan.net/html/1679306313531_0f6c13/index.html")),notNeedAdapter:!1})}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.js'});require("sub_drug/sub-drug-inner/channel-page/components/medicine-sign/index.js");