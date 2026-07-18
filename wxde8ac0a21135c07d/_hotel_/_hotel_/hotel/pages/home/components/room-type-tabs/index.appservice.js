$gwx35_XC_130=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_130 || [];
function gz$gwx35_XC_130_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_130_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_130_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_130_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'roomTypes']])
Z(z[0])
Z([3,'clickChangeRoomType'])
Z([a,[3,'room-type-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'currentRoomType']]],[1,'active '],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isShow']],[1,''],[1,'display-none']]])
Z([[7],[3,'item']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'cornerText']],[[6],[[6],[[7],[3,'item']],[3,'cornerText']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_130_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_130_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_130=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_130=true;
var x=['./hotel/pages/home/components/room-type-tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_130_1()
var bIMB=_v()
_(r,bIMB)
var oJMB=function(oLMB,xKMB,fMMB,gg){
var hOMB=_mz(z,'view',['bind:tap',4,'class',1,'data-info',2],[],oLMB,xKMB,gg)
var oPMB=_v()
_(hOMB,oPMB)
if(_oz(z,7,oLMB,xKMB,gg)){oPMB.wxVkey=1
}
oPMB.wxXCkey=1
_(fMMB,hOMB)
return fMMB
}
bIMB.wxXCkey=2
_2z(z,2,oJMB,e,s,gg,bIMB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_130";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_130();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/home/components/room-type-tabs/index.wxml'] = [$gwx35_XC_130, './hotel/pages/home/components/room-type-tabs/index.wxml'];else __wxAppCode__['hotel/pages/home/components/room-type-tabs/index.wxml'] = $gwx35_XC_130( './hotel/pages/home/components/room-type-tabs/index.wxml' );
	;__wxRoute = "hotel/pages/home/components/room-type-tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/home/components/room-type-tabs/index.js";define("hotel/pages/home/components/room-type-tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{roomTypes:{type:Array,value:[]},currentRoomType:{type:String,value:""}},methods:{clickChangeRoomType:function(e){var t=(e&&e.currentTarget&&e.currentTarget.dataset).info;this.triggerEvent("clickChangeRoomType",t)}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/home/components/room-type-tabs/index.js'});require("hotel/pages/home/components/room-type-tabs/index.js");