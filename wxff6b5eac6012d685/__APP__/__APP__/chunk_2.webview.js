$gwx_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_12 || [];
function gz$gwx_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClickMask'])
Z([a,[3,'i-as-mask i-class-mask '],[[2,'?:'],[[7],[3,'visible']],[1,'i-as-mask-show'],[1,'']]])
Z([a,[3,'i-class i-as '],[[2,'?:'],[[7],[3,'visible']],[1,'i-as-show'],[1,'']]])
Z([3,'i-as-header i-class-header'])
Z([3,'header'])
Z([3,'i-as-actions'])
Z([[7],[3,'actions']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'i-as-action-item'])
Z([3,'handleClickItem'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([3,'large'])
Z([3,'ghost'])
Z([[6],[[7],[3,'item']],[3,'loading']])
Z([3,'i-as-btn-loading'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'i-as-btn-icon'])
Z(z[16])
Z([3,'i-as-btn-text'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'color']],[[2,'+'],[1,'color: '],[[6],[[7],[3,'item']],[3,'color']]],[1,'']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[7],[3,'showCancel']])
Z([3,'i-as-cancel'])
Z([3,'handleClickCancel'])
Z([3,'i-as-cancel-btn'])
Z([3,'true'])
Z(z[12])
Z(z[13])
Z([a,[[7],[3,'cancelText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_12=true;
var x=['./dist/action-sheet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_12_1()
var e4M=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
_(r,e4M)
var b5M=_n('view')
_rz(z,b5M,'class',2,e,s,gg)
var x7M=_n('view')
_rz(z,x7M,'class',3,e,s,gg)
var o8M=_n('slot')
_rz(z,o8M,'name',4,e,s,gg)
_(x7M,o8M)
_(b5M,x7M)
var f9M=_n('view')
_rz(z,f9M,'class',5,e,s,gg)
var c0M=_v()
_(f9M,c0M)
var hAN=function(cCN,oBN,oDN,gg){
var aFN=_n('view')
_rz(z,aFN,'class',8,cCN,oBN,gg)
var tGN=_mz(z,'i-button',['long',-1,'bind:click',9,'data-index',1,'openType',2,'size',3,'type',4],[],cCN,oBN,gg)
var eHN=_v()
_(tGN,eHN)
if(_oz(z,14,cCN,oBN,gg)){eHN.wxVkey=1
var oJN=_n('view')
_rz(z,oJN,'class',15,cCN,oBN,gg)
_(eHN,oJN)
}
var bIN=_v()
_(tGN,bIN)
if(_oz(z,16,cCN,oBN,gg)){bIN.wxVkey=1
var xKN=_mz(z,'i-icon',['iClass',17,'type',1],[],cCN,oBN,gg)
_(bIN,xKN)
}
var oLN=_mz(z,'view',['class',19,'style',1],[],cCN,oBN,gg)
var fMN=_oz(z,21,cCN,oBN,gg)
_(oLN,fMN)
_(tGN,oLN)
eHN.wxXCkey=1
bIN.wxXCkey=1
bIN.wxXCkey=3
_(aFN,tGN)
_(oDN,aFN)
return oDN
}
c0M.wxXCkey=4
_2z(z,6,hAN,e,s,gg,c0M,'item','index','{{item.name}}')
_(b5M,f9M)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,22,e,s,gg)){o6M.wxVkey=1
var cNN=_n('view')
_rz(z,cNN,'class',23,e,s,gg)
var hON=_mz(z,'i-button',['bind:click',24,'iClass',1,'long',2,'size',3,'type',4],[],e,s,gg)
var oPN=_oz(z,29,e,s,gg)
_(hON,oPN)
_(cNN,hON)
_(o6M,cNN)
}
o6M.wxXCkey=1
o6M.wxXCkey=3
_(r,b5M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/action-sheet/index.wxml'] = [$gwx_XC_12, './dist/action-sheet/index.wxml'];else __wxAppCode__['dist/action-sheet/index.wxml'] = $gwx_XC_12( './dist/action-sheet/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/action-sheet/index.wxss'] = setCssToHead([".",[1],"i-as{background:#f7f7f7;bottom:0;box-sizing:border-box;left:0;position:fixed;right:0;-webkit-transform:translate3d(0,100%,0);transform:translate3d(0,100%,0);-webkit-transform-origin:center;transform-origin:center;transition:all .2s ease-in-out;visibility:hidden;width:100%;z-index:900}\n.",[1],"i-as-show{-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0);visibility:visible}\n.",[1],"i-as-mask{background:rgba(0,0,0,.7);bottom:0;left:0;opacity:0;position:fixed;right:0;top:0;transition:all .2s ease-in-out;visibility:hidden;z-index:900}\n.",[1],"i-as-mask-show{opacity:1;visibility:visible}\n.",[1],"i-as-action-item{position:relative}\n.",[1],"i-as-action-item::after{border:solid #e9eaec;border-width:0 0 1px;box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"i-as-header{background:#fff;color:#80848f;font-size:12px;position:relative;text-align:center}\n.",[1],"i-as-header::after{border:solid #e9eaec;border-width:0 0 1px;box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"i-as-cancel{margin-top:6px}\n.",[1],"i-as-btn-loading{-webkit-animation:btn-spin .6s linear;animation:btn-spin .6s linear;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite;background:0 0;border:2px solid #e5e5e5;border-radius:50%;border-top-color:#666;height:12px;margin-right:10px;width:12px}\n.",[1],"i-as-btn-loading,.",[1],"i-as-btn-text{display:inline-block;vertical-align:middle}\n.",[1],"i-as-btn-icon{font-size:14px!important;margin-right:4px}\n@-webkit-keyframes btn-spin{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes btn-spin{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}",],undefined,{path:"./dist/action-sheet/index.wxss"});
}