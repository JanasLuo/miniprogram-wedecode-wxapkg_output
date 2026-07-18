$gwx22_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_91 || [];
function gz$gwx22_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'expressWayWords']])
Z([3,'_tic'])
Z([1,false])
Z([1,true])
Z([3,'d5a4c'])
Z([3,'配送方式'])
Z(z[1])
Z([3,'_p'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[7],[3,'isLink']])
Z(z[5])
Z([[2,'&&'],[[6],[[7],[3,'selected']],[3,'available']],[[2,'||'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'selected']],[3,'postageTitle']],[1,'同城配送']],[[2,'!=='],[[6],[[7],[3,'selected']],[3,'postageTitle']],[1,'快递']]],[[2,'!'],[[7],[3,'isRetailShop']]]]])
Z(z[1])
Z(z[7])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z(z[3])
Z([[7],[3,'showPopup']])
Z(z[3])
Z([3,'选择配送方式'])
Z(z[1])
Z([3,'c08e04'])
Z([[6],[[7],[3,'postage']],[3,'currentExpressType']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'formattedPostageItems']])
Z([3,'expressType'])
Z(z[1])
Z(z[7])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'available']])
Z([3,'c0cb82'])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectExpressWay']],[[8],'args',[[4],[[5],[[5],[[7],[3,'index']]],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'postageWarnDesc']])
Z([3,'c7571c'])
Z(z[1])
Z([3,'var(--main-bg, #323233)'])
Z([3,'a1fcd'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'available']]])
Z([3,'18px'])
Z([[6],[[7],[3,'item']],[3,'expressType']])
Z([3,'right-icon'])
Z([[6],[[7],[3,'selected']],[3,'expressType']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_91=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_91_1()
var oFX=_n('view')
var cGX=_v()
_(oFX,cGX)
if(_oz(z,0,e,s,gg)){cGX.wxVkey=1
var oHX=_mz(z,'b',['bind:_init',1,'border',1,'center',2,'customClass',3,'title',4],[],e,s,gg)
_(cGX,oHX)
}
else{cGX.wxVkey=2
var lIX=_mz(z,'b',['bind:_init',6,'bind:tap',1,'border',2,'center',3,'customClass',4,'data-t',5,'isLink',6,'title',7],[],e,s,gg)
var aJX=_v()
_(lIX,aJX)
if(_oz(z,14,e,s,gg)){aJX.wxVkey=1
}
aJX.wxXCkey=1
_(cGX,lIX)
}
var tKX=_mz(z,'a',['bind:_init',15,'bind:close',1,'data-t',2,'disablePadding',3,'show',4,'showClose',5,'title',6],[],e,s,gg)
var eLX=_mz(z,'c',['bind:_init',22,'customClass',1,'value',2],[],e,s,gg)
var bMX=_v()
_(eLX,bMX)
var oNX=function(oPX,xOX,fQX,gg){
var hSX=_mz(z,'b',['bind:_init',29,'bind:tap',1,'border',2,'center',3,'clickable',4,'customClass',5,'data-t',6,'label',7,'valueClass',8],[],oPX,xOX,gg)
var oTX=_mz(z,'d',['bind:_init',38,'checkedColor',1,'customClass',2,'disabled',3,'iconSize',4,'name',5,'slot',6,'value',7],[],oPX,xOX,gg)
_(hSX,oTX)
_(fQX,hSX)
return fQX
}
bMX.wxXCkey=4
_2z(z,27,oNX,e,s,gg,bMX,'item','index','expressType')
_(tKX,eLX)
_(oFX,tKX)
cGX.wxXCkey=1
cGX.wxXCkey=3
cGX.wxXCkey=3
_(r,oFX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.wxml'] = [$gwx22_XC_91, './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.wxml'] = $gwx22_XC_91( './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.js";define("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0uGb",Object.assign({},require("~/v.js").modules,{"0uGb":function(e,o,s){s.r(o);var t=s("DXKY"),r={props:{postage:Object,isRetailShop:Boolean,show:Boolean,isLink:Boolean,selected:Object,formattedPostageItems:Array,showPopup:Boolean,expressWayWords:String},created(){t.a.on("onSelectExpressWay",e=>{this.$emit("onSelectExpressWay",{index:e})})},destroyed(){t.a.off("onSelectExpressWay")},methods:{onClick(){this.$emit("onClick")},onClose(){this.$emit("onClose")},onSelectExpressWay(e,o){this.$emit("onSelectExpressWay",{index:e,item:o})}},ud:!0},a=s("9ZMt");o.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.js'});require("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/express-way/ExpressWayCell.js");