$gwx48_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_34 || [];
function gz$gwx48_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'onClick'])
Z([a,[3,'mvp-float-marker '],[[2,'?:'],[[2,'==='],[[7],[3,'bottom']],[1,100]],[1,'bottom-100'],[1,'bottom-296']]])
Z([[2,'!'],[[7],[3,'isScrolling']]])
Z([3,'mvp-float-marker-con'])
Z([a,[3,'background-image: url('],[[2,'||'],[[6],[[7],[3,'jsonData']],[3,'imgUrl']],[1,'https://p0.meituan.net/ingee/1093b1af91ab1a1df8b5321a3559bc1b23158.png']],[3,');']])
Z([3,'mvp-float-marker-mount'])
Z([3,'mvp-highlight'])
Z([a,[[6],[[7],[3,'jsonData']],[3,'originAmount']]])
Z([3,'元'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'jsonData']],[3,'status']],[1,1]],[[6],[[7],[3,'jsonData']],[3,'leftTime']]])
Z([3,'mvp-float-marker-count-down'])
Z([3,'onTimeEnd'])
Z([3,'countdown-time-text'])
Z([3,'countdown-second-time-text'])
Z(z[13])
Z([3,'hh:mm:ss'])
Z([[6],[[7],[3,'jsonData']],[3,'leftTime']])
Z([3,'mvp-float-marker-outdate'])
Z([3,'后失效'])
Z([3,'mvp-float-marker-btn'])
Z([3,'https://p0.meituan.net/ingee/ef78ef7e442d946b025ccb1b245dba9b6066.png'])
Z([3,'width:92rpx;height:46rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_34=true;
var x=['./waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_34_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
var hSQ=_mz(z,'dock',['bind:tap',1,'customClassContainer',1,'visible',2],[],e,s,gg)
var oTQ=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',6,e,s,gg)
var lWQ=_n('span')
_rz(z,lWQ,'class',7,e,s,gg)
var aXQ=_oz(z,8,e,s,gg)
_(lWQ,aXQ)
_(oVQ,lWQ)
var tYQ=_n('span')
var eZQ=_oz(z,9,e,s,gg)
_(tYQ,eZQ)
_(oVQ,tYQ)
_(oTQ,oVQ)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,10,e,s,gg)){cUQ.wxVkey=1
var b1Q=_n('view')
_rz(z,b1Q,'class',11,e,s,gg)
var o2Q=_mz(z,'count-down',['bind:timeend',12,'customItemClass',1,'customSecondItemClass',2,'customTimeClass',3,'format',4,'leftMSecond',5],[],e,s,gg)
_(b1Q,o2Q)
_(cUQ,b1Q)
var x3Q=_n('view')
_rz(z,x3Q,'class',18,e,s,gg)
var o4Q=_oz(z,19,e,s,gg)
_(x3Q,o4Q)
_(cUQ,x3Q)
}
else{cUQ.wxVkey=2
var f5Q=_n('view')
_rz(z,f5Q,'class',20,e,s,gg)
var c6Q=_mz(z,'image',['src',21,'style',1],[],e,s,gg)
_(f5Q,c6Q)
_(cUQ,f5Q)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
cUQ.wxXCkey=3
_(hSQ,oTQ)
_(cRQ,hSQ)
}
cRQ.wxXCkey=1
cRQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_34";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxml'] = [$gwx48_XC_34, './waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxml'] = $gwx48_XC_34( './waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxss'] = setCssToHead([".",[1],"mvp-float-marker{align-items:center;display:flex;flex-direction:column;height:auto!important;right:",[0,12],"!important;width:",[0,140],";z-index:999}\n.",[1],"mvp-float-marker.",[1],"bottom-296{bottom:calc(env(safe-area-inset-bottom) + ",[0,407],")}\n.",[1],"mvp-float-marker.",[1],"bottom-100{bottom:calc(env(safe-area-inset-bottom) + ",[0,211],")}\n.",[1],"mvp-float-marker-con{background-size:contain;height:",[0,150],";position:absolute;width:",[0,140],"}\n.",[1],"mvp-float-marker-mount{bottom:",[0,92],";color:#f21800;font-size:",[0,16],";position:absolute;text-align:center;width:100%}\n.",[1],"mvp-highlight{font-size:",[0,30],";font-weight:600}\n.",[1],"countdown-time-text{background:transparent!important;color:#fff;font-size:",[0,18],";min-width:auto!important}\n.",[1],"countdown-time-text::after{color:#fff!important;margin:0!important}\n.",[1],"mvp-float-marker-count-down{bottom:",[0,46],";display:flex;justify-content:center;position:absolute;text-align:center;width:100%}\n.",[1],"countdown-second-time-text::after{content:\x22\x22!important}\n.",[1],"mvp-float-marker-outdate{bottom:",[0,34],";color:#ffe0e0;font-size:",[0,13],";position:absolute;text-align:center;width:100%}\n.",[1],"mvp-float-marker-btn{bottom:",[0,28],";height:",[0,46],";position:absolute;text-align:center;width:100%}\n",],undefined,{path:"./waimai-bargain-sub1/async-market-components/superMarket/bargain-mvp-float-marker/index.wxss"});
}