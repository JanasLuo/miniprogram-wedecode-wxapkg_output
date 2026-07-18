$gwx97_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_80 || [];
function gz$gwx97_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperReturnInfo']],[3,'isShowPaperReturnInfo']])
Z(z[0])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]],[1,'温馨提示'],[1,'当前无法线上退票']])
Z([3,'refund-desc'])
Z([a,[3,' '],[[6],[[7],[3,'paperReturnInfo']],[3,'returnInterceptPop']],[3,' ']])
Z([[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]])
Z([3,'modal-bottom-bar'])
Z([3,'cancelRefundTypeHandler'])
Z([3,'modal-confirm-button'])
Z([3,'width: 100%'])
Z([3,'我知道了'])
Z(z[6])
Z(z[7])
Z([3,'modal-cancel-button modal-button'])
Z([3,'前往车站退票'])
Z([3,'confirmRefundTypeHandler'])
Z([3,'modal-confirm-button modal-button'])
Z([3,'跑腿代退¥15/人'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_80=true;
var x=['./train/pages/order-view/components/refund-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_80_1()
var eR5B=_v()
_(r,eR5B)
if(_oz(z,0,e,s,gg)){eR5B.wxVkey=1
var bS5B=_mz(z,'half-modal',['show',1,'title',1],[],e,s,gg)
var xU5B=_n('view')
_rz(z,xU5B,'class',3,e,s,gg)
var oV5B=_oz(z,4,e,s,gg)
_(xU5B,oV5B)
_(bS5B,xU5B)
var oT5B=_v()
_(bS5B,oT5B)
if(_oz(z,5,e,s,gg)){oT5B.wxVkey=1
var fW5B=_n('view')
_rz(z,fW5B,'class',6,e,s,gg)
var cX5B=_mz(z,'button',['bindtap',7,'class',1,'style',2],[],e,s,gg)
var hY5B=_oz(z,10,e,s,gg)
_(cX5B,hY5B)
_(fW5B,cX5B)
_(oT5B,fW5B)
}
else{oT5B.wxVkey=2
var oZ5B=_n('view')
_rz(z,oZ5B,'class',11,e,s,gg)
var c15B=_mz(z,'button',['bindtap',12,'class',1],[],e,s,gg)
var o25B=_oz(z,14,e,s,gg)
_(c15B,o25B)
_(oZ5B,c15B)
var l35B=_mz(z,'button',['bindtap',15,'class',1],[],e,s,gg)
var a45B=_oz(z,17,e,s,gg)
_(l35B,a45B)
_(oZ5B,l35B)
_(oT5B,oZ5B)
}
oT5B.wxXCkey=1
_(eR5B,bS5B)
}
eR5B.wxXCkey=1
eR5B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = [$gwx97_XC_80, './train/pages/order-view/components/refund-type/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = $gwx97_XC_80( './train/pages/order-view/components/refund-type/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/refund-type/index.wxss'] = setCssToHead([".",[1],"refund-desc{min-height:",[0,198],";padding:",[0,24]," ",[0,30]," ",[0,20],"}\n.",[1],"modal-bottom-bar{align-items:flex-end;display:flex;height:",[0,126],";justify-content:space-between;padding:0 ",[0,36],"}\n.",[1],"modal-button{color:#000;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,90],";letter-spacing:0;line-height:",[0,90],";opacity:.84;text-align:center;width:",[0,330],"}\n.",[1],"modal-cancel-button{background:rgba(0,0,0,.06);border-radius:",[0,45],"}\n.",[1],"modal-confirm-button{background-image:linear-gradient(135deg,#ffd100,#ffc60c);border-radius:",[0,45],"}\n",],undefined,{path:"./train/pages/order-view/components/refund-type/index.wxss"});
}