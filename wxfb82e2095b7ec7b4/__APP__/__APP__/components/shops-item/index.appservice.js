$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goShop'])
Z([3,'content-box'])
Z([3,'img-box'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./components/shops-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var tEB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bGB=_n('view')
_rz(z,bGB,'class',2,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,3,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,4,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(tEB,bGB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,5,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var oJB=_v()
_(eFB,oJB)
if(_oz(z,6,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
}
eFB.wxXCkey=1
_(r,tEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/shops-item/index.wxml'] = [$gwx_XC_7, './components/shops-item/index.wxml'];else __wxAppCode__['components/shops-item/index.wxml'] = $gwx_XC_7( './components/shops-item/index.wxml' );
	;__wxRoute = "components/shops-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/shops-item/index.js";define("components/shops-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();Component({properties:{item:{type:Object,value:""},venuesId:{type:String,value:""},userId:{type:String,value:""}},data:{hot:0},attached:function(){if(3==this.data.item.type){var e=this.data.item.totalNum;this.setData({hot:parseInt(t.numMulti(e/this.data.item.total,100))})}},methods:{goShop:function(){this.data.venuesId?wx.navigateTo({url:"/choiceness/pages/support-content/support-content?id="+this.data.item.id+"&shareVenuesId="+this.data.venuesId+"&shareUserId="+this.data.userId}):wx.navigateTo({url:"/choiceness/pages/support-content/support-content?id="+this.data.item.id})}}});
},{isPage:false,isComponent:true,currentFile:'components/shops-item/index.js'});require("components/shops-item/index.js");