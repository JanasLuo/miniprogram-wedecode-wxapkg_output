$gwx86_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_3 || [];
function gz$gwx86_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'bottom-tab '],[[2,'?:'],[[7],[3,'isIPhoneX']],[1,'iphonex'],[1,'']]])
Z([[7],[3,'bottomIcons']])
Z([3,'index'])
Z([3,'jumpTab'])
Z([3,'tab-container'])
Z([[7],[3,'item']])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[[6],[[7],[3,'item']],[3,'iconChooseImageUrl']],[[6],[[7],[3,'item']],[3,'iconImageUrl']]])
Z([a,[3,'tab-text '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[1,'current'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'iconName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_3=true;
var x=['./traffic-home/components/switch-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_3_1()
var aBD=_n('view')
_rz(z,aBD,'class',0,e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_mz(z,'view',['bind:tap',3,'class',1,'data-info',2],[],oFD,bED,gg)
var cJD=_mz(z,'image',['class',6,'src',1],[],oFD,bED,gg)
_(fID,cJD)
var hKD=_n('text')
_rz(z,hKD,'class',8,oFD,bED,gg)
var oLD=_oz(z,9,oFD,bED,gg)
_(hKD,oLD)
_(fID,hKD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=4
_2z(z,1,eDD,e,s,gg,tCD,'item','index','index')
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = [$gwx86_XC_3, './traffic-home/components/switch-tab/index.wxml'];else __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = $gwx86_XC_3( './traffic-home/components/switch-tab/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/components/switch-tab/index.wxss'] = setCssToHead([".",[1],"bottom-tab{background-color:#fff;border:1px solid rgba(0,0,0,.09);bottom:0;display:flex;height:",[0,112],";position:fixed;width:100%;z-index:99}\n.",[1],"bottom-tab.",[1],"iphonex{height:",[0,146],";padding-bottom:",[0,34],"}\n.",[1],"tab-container{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center}\n.",[1],"tab-icon{height:",[0,48],";width:",[0,48],"}\n.",[1],"tab-text{color:rgba(0,0,0,.42);font-family:PingFang SC;font-size:",[0,22],";font-weight:700}\n.",[1],"tab-text.",[1],"current{color:rgba(0,0,0,.84)}\n",],undefined,{path:"./traffic-home/components/switch-tab/index.wxss"});
}