$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'i-class i-input-number i-input-number-size-'],[[7],[3,'size']]])
Z([3,'handleMinus'])
Z([a,[3,'nView i-input-number-minus '],[[2,'?:'],[[2,'<='],[[7],[3,'value']],[[7],[3,'min']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'<='],[[7],[3,'value']],[[7],[3,'min']]])
Z([3,'-'])
Z([3,'handleBlur'])
Z([a,[3,'i-input-number-text '],[[2,'?:'],[[2,'>='],[[7],[3,'min']],[[7],[3,'max']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'>='],[[7],[3,'min']],[[7],[3,'max']]])
Z([3,'number'])
Z([[7],[3,'value']])
Z([3,'handlePlus'])
Z([a,[3,'nView i-input-number-plus '],[[2,'?:'],[[2,'>='],[[7],[3,'value']],[[7],[3,'max']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'>='],[[7],[3,'value']],[[7],[3,'max']]])
Z([3,'+'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./dist/input-number-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var e0G=_n('view')
_rz(z,e0G,'class',0,e,s,gg)
var bAH=_mz(z,'view',['bindtap',1,'class',1,'data-disabled',2],[],e,s,gg)
var oBH=_oz(z,4,e,s,gg)
_(bAH,oBH)
_(e0G,bAH)
var xCH=_mz(z,'input',['bindblur',5,'class',1,'disabled',2,'type',3,'value',4],[],e,s,gg)
_(e0G,xCH)
var oDH=_mz(z,'view',['bindtap',10,'class',1,'data-disabled',2],[],e,s,gg)
var fEH=_oz(z,13,e,s,gg)
_(oDH,fEH)
_(e0G,oDH)
_(r,e0G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/input-number-pay/index.wxml'] = [$gwx_XC_18, './dist/input-number-pay/index.wxml'];else __wxAppCode__['dist/input-number-pay/index.wxml'] = $gwx_XC_18( './dist/input-number-pay/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/input-number-pay/index.wxss'] = setCssToHead([".",[1],"i-input-number{color:#495060;display:-webkit-flex;display:flex}\n.",[1],"i-input-number,.",[1],"i-input-number .",[1],"nView{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.",[1],"i-input-number .",[1],"nView{border:",[0,2]," solid #39b7ff;color:#39b7ff;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,40],";height:",[0,46],";min-width:",[0,46],"}\n.",[1],"i-input-number-minus{border-radius:",[0,4]," 0 0 ",[0,4],";border-right:none}\n.",[1],"i-input-number-plus{border-left:none;border-radius:0 ",[0,4]," ",[0,4]," 0}\n.",[1],"i-input-number-text{border-bottom:",[0,2]," solid #dadada;border-top:",[0,2]," solid #dadada;box-sizing:border-box;display:inline-block;font-size:",[0,24],";height:",[0,46],";line-height:",[0,46],";min-height:auto;text-align:center;vertical-align:middle;width:",[0,68],"}\n.",[1],"i-input-number-disabled{background:#f7f7f7;border-color:#dddee1;color:#bbbec4}\n",],undefined,{path:"./dist/input-number-pay/index.wxss"});
}