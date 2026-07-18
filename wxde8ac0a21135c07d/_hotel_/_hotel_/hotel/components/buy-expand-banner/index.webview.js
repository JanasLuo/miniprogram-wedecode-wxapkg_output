$gwx35_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_13 || [];
function gz$gwx35_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reportMV'])
Z([a,[3,'wrap '],[[2,'?:'],[[2,'==='],[[7],[3,'source']],[1,'offline']],[1,'wrap-offline'],[1,'']]])
Z([3,'icon'])
Z([[7],[3,'iconSrc']])
Z([a,[3,'width: '],[[7],[3,'iconHeight']],[3,'rpx']])
Z([[2,'/'],[[6],[[7],[3,'couponDetail']],[3,'money']],[1,100]])
Z([3,'handleExpire'])
Z([1,'下单立减'])
Z([[6],[[7],[3,'couponDetail']],[3,'endTime']])
Z([[6],[[7],[3,'couponDetail']],[3,'title']])
Z([[2,'<'],[[7],[3,'status']],[1,1]])
Z([3,'expand'])
Z([a,[3,'btn '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[[2,'-'],[1,1]]],[1,'blurry'],[1,'']]])
Z([3,'btn-text'])
Z([a,[[7],[3,'btnName']]])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'btn-arrow'])
Z([3,'heightFix'])
Z([3,'https://p0.meituan.net/travelcube/7e7abe8b7b7100a8c241b853144ab4f03551.gif'])
Z([3,'mark'])
Z([3,'https://p0.meituan.net/ingee/ee1eff2b8a79aea5b6b624bffb0125019462.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_13=true;
var x=['./hotel/components/buy-expand-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_13_1()
var lMM=_n('view-mv')
_rz(z,lMM,'bind:reportMV',0,e,s,gg)
var aNM=_n('view')
_rz(z,aNM,'class',1,e,s,gg)
var ePM=_mz(z,'image',['class',2,'src',1,'style',2],[],e,s,gg)
_(aNM,ePM)
var bQM=_mz(z,'coupon-detail',['amount',5,'bind:handleExpire',1,'desc',2,'expireTime',3,'title',4],[],e,s,gg)
_(aNM,bQM)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,10,e,s,gg)){tOM.wxVkey=1
var oRM=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',13,e,s,gg)
var fUM=_oz(z,14,e,s,gg)
_(oTM,fUM)
_(oRM,oTM)
var xSM=_v()
_(oRM,xSM)
if(_oz(z,15,e,s,gg)){xSM.wxVkey=1
var cVM=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(xSM,cVM)
}
xSM.wxXCkey=1
xSM.wxXCkey=3
_(tOM,oRM)
}
else{tOM.wxVkey=2
var hWM=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(tOM,hWM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
tOM.wxXCkey=3
_(lMM,aNM)
_(r,lMM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/buy-expand-banner/index.wxml'] = [$gwx35_XC_13, './hotel/components/buy-expand-banner/index.wxml'];else __wxAppCode__['hotel/components/buy-expand-banner/index.wxml'] = $gwx35_XC_13( './hotel/components/buy-expand-banner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/components/buy-expand-banner/index.wxss'] = setCssToHead([".",[1],"wrap{align-items:center;background:#fff9e7;border-radius:",[0,16],";display:flex;justify-content:space-between;margin:",[0,10]," ",[0,32],";padding:",[0,48]," ",[0,28]," ",[0,24],";position:relative}\n.",[1],"wrap-offline{margin:",[0,20]," 0}\n.",[1],"wrap .",[1],"icon{height:",[0,32],";left:0;position:absolute;top:0;width:",[0,150],"}\n.",[1],"wrap .",[1],"btn{background:linear-gradient(256deg,#ff4b10 19%,#f70);border-radius:",[0,32],";padding:",[0,18]," ",[0,24],";position:relative;width:",[0,100],"}\n.",[1],"wrap .",[1],"btn-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:600;line-height:",[0,24],";text-align:center}\n.",[1],"wrap .",[1],"btn-arrow{bottom:0;height:",[0,60],";position:absolute;right:",[0,-10],";width:",[0,38],"}\n.",[1],"wrap .",[1],"mark{height:",[0,126],";position:absolute;right:0;top:",[0,13],";width:",[0,126],"}\n.",[1],"blurry{opacity:.7}\n",],undefined,{path:"./hotel/components/buy-expand-banner/index.wxss"});
}