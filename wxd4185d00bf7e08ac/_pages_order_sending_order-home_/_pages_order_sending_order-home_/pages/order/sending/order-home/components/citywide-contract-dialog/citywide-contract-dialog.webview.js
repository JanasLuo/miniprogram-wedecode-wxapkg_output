$gwx24_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_2 || [];
function gz$gwx24_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onContractConfirm'])
Z([3,'citywideContractDialogClose'])
Z([[7],[3,'confirmBtnText']])
Z([[7],[3,'isConfirmDisable']])
Z([[7],[3,'show']])
Z([3,'citywide-contract-dialog-title p-d-container'])
Z([3,'title'])
Z([3,'citywide-contract-dialog-sv'])
Z([[7],[3,'scrollToLeft']])
Z([1,true])
Z([a,[3,'citywide-contract-dialog-text '],[[2,'&&'],[[2,'==='],[[7],[3,'currentIndex']],[1,1]],[1,'citywide-contract-dialog-disable']]])
Z([3,'1'])
Z([3,'《同城急送电子运单契约条款》'])
Z([a,z[10][1],[[2,'&&'],[[2,'==='],[[7],[3,'currentIndex']],[1,0]],[1,'citywide-contract-dialog-disable']]])
Z([3,'0'])
Z([3,'《同城急送保价协议》'])
Z(z[1])
Z([3,'citywide-contract-dialog-close'])
Z([3,'+'])
Z([3,'noop'])
Z([3,'p-d-container'])
Z([3,'body'])
Z([3,'readServiceEnd'])
Z([3,'content'])
Z([[7],[3,'scrollToTop']])
Z([3,'true'])
Z([[6],[[7],[3,'electronicContract']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_2=true;
var x=['./pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_2_1()
var lQB=_mz(z,'base-contract-dialog',['bind:onConfirmTap',0,'bind:onMongoTap',1,'confirmText',1,'isConfirmDisable',2,'show',3],[],e,s,gg)
var aRB=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var tSB=_mz(z,'scroll-view',['class',7,'scrollLeft',1,'scrollX',2],[],e,s,gg)
var eTB=_mz(z,'text',['class',10,'data-index',1],[],e,s,gg)
var bUB=_oz(z,12,e,s,gg)
_(eTB,bUB)
_(tSB,eTB)
var oVB=_mz(z,'text',['class',13,'data-index',1],[],e,s,gg)
var xWB=_oz(z,15,e,s,gg)
_(oVB,xWB)
_(tSB,oVB)
_(aRB,tSB)
var oXB=_mz(z,'text',['bind:tap',16,'class',1],[],e,s,gg)
var fYB=_oz(z,18,e,s,gg)
_(oXB,fYB)
_(aRB,oXB)
_(lQB,aRB)
var cZB=_mz(z,'view',['catch:touchmove',19,'class',1,'slot',2],[],e,s,gg)
var h1B=_mz(z,'scroll-view',['bindscrolltolower',22,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var o2B=_n('sfmp-html')
_rz(z,o2B,'html',26,e,s,gg)
_(h1B,o2B)
_(cZB,h1B)
_(lQB,cZB)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'] = [$gwx24_XC_2, './pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'] = $gwx24_XC_2( './pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxss'] = setCssToHead([".",[1],"citywide-contract-dialog-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"citywide-contract-dialog-sv{box-sizing:border-box;white-space:nowrap;width:",[0,600],"}\n.",[1],"citywide-contract-dialog-close{font-size:",[0,60],";-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"citywide-contract-dialog-text{font-size:",[0,30],"}\n.",[1],"citywide-contract-dialog-disable{opacity:.3}\n.",[1],"content,.",[1],"fc-content{font-size:",[0,26],";height:",[0,818],"}\n.",[1],"content .",[1],"red,.",[1],"fc-content .",[1],"red{color:#cc3244}\n.",[1],"content .",[1],"item,.",[1],"fc-content .",[1],"item{margin-bottom:",[0,39],"}\n.",[1],"content .",[1],"blod,.",[1],"fc-content .",[1],"blod{font-weight:700}\n.",[1],"p-d-container{padding:0 ",[0,40],"}\n",],undefined,{path:"./pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxss"});
}