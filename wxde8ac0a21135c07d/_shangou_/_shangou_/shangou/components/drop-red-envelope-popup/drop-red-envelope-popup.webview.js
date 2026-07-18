$gwx56_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_24 || [];
function gz$gwx56_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([3,'container'])
Z([[2,'!'],[[7],[3,'showed']]])
Z([[2,'&&'],[[7],[3,'headerImageUrl']],[[2,'>'],[[6],[[7],[3,'headerImageUrl']],[3,'length']],[1,0]]])
Z([3,'header-img'])
Z([[7],[3,'headerImageUrl']])
Z([3,'envelope-area'])
Z([a,[3,'background: '],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'envelopeList']])
Z([[7],[3,'idx']])
Z([a,[3,'envelope-item envelope-item-'],z[11],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'envelopeList']],[3,'length']],[1,1]]],[1,'last-envelope-item'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'floatValue']])
Z([[6],[[7],[3,'item']],[3,'goToUseBackgroundColor']])
Z([[6],[[7],[3,'item']],[3,'goToUseBackgroundTextColor']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'integerValue']])
Z([[6],[[7],[3,'item']],[3,'isSpecialDelivery']])
Z([[6],[[7],[3,'item']],[3,'redEnvelopeName']])
Z([[6],[[7],[3,'item']],[3,'showCurrencySymbol']])
Z([[6],[[7],[3,'item']],[3,'showDiscountSymbol']])
Z([[6],[[7],[3,'item']],[3,'termOfValidity']])
Z([[6],[[7],[3,'item']],[3,'useRestrictions']])
Z([3,'ad-image'])
Z([3,'onClickAd'])
Z(z[24])
Z([[7],[3,'adPicUrl']])
Z([3,'hide'])
Z([3,'close'])
Z([3,'https://p0.meituan.net/waimaiwxapp/5355659b70c52fa2d79297e44b048f7c2521.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_24=true;
var x=['./shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_24_1()
var oR2=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var lS2=_n('view')
var aT2=_v()
_(lS2,aT2)
if(_oz(z,3,e,s,gg)){aT2.wxVkey=1
var tU2=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aT2,tU2)
var eV2=_mz(z,'scroll-view',['scrollY',-1,'class',6,'style',1],[],e,s,gg)
var bW2=_v()
_(eV2,bW2)
var oX2=function(oZ2,xY2,f12,gg){
var h32=_n('view')
_rz(z,h32,'class',12,oZ2,xY2,gg)
var o42=_mz(z,'red-envelope-item',['floatValue',13,'goToUseBackgroundColor',1,'goToUseBackgroundTextColor',2,'index',3,'integerValue',4,'isSpecialDelivery',5,'redEnvelopeName',6,'showCurrencySymbol',7,'showDiscountSymbol',8,'termOfValidity',9,'useRestrictions',10],[],oZ2,xY2,gg)
_(h32,o42)
_(f12,h32)
return f12
}
bW2.wxXCkey=4
_2z(z,10,oX2,e,s,gg,bW2,'item','idx','{{idx}}')
_(aT2,eV2)
}
else{aT2.wxVkey=2
var c52=_n('view')
_rz(z,c52,'class',24,e,s,gg)
var o62=_mz(z,'image',['bindtap',25,'class',1,'src',2],[],e,s,gg)
_(c52,o62)
_(aT2,c52)
}
aT2.wxXCkey=1
aT2.wxXCkey=3
aT2.wxXCkey=3
_(oR2,lS2)
var l72=_mz(z,'image',['bindtap',28,'class',1,'src',2],[],e,s,gg)
_(oR2,l72)
_(r,oR2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'] = [$gwx56_XC_24, './shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'];else __wxAppCode__['shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'] = $gwx56_XC_24( './shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxss'] = setCssToHead([".",[1],"container{align-items:center;background:rgba(0,0,0,.4);display:flex;flex-direction:column;height:100%;justify-content:center;left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:101}\n.",[1],"close{height:",[0,80],";margin-top:",[0,30],";width:",[0,80],"}\n.",[1],"header-img{display:block;height:",[0,320],";width:",[0,640],"}\n.",[1],"ad-image{height:",[0,800],";width:",[0,600],"}\n.",[1],"envelope-area{border-radius:0 0 16px 16px;max-height:",[0,540],";width:",[0,640],"}\n.",[1],"envelope-item{display:flex;justify-content:center;padding-top:",[0,20],";width:100%}\n.",[1],"last-envelope-item{padding-bottom:",[0,30],"}\n",],undefined,{path:"./shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxss"});
}