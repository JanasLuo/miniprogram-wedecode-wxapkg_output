$gwx102_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_28 || [];
function gz$gwx102_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tagsContainer'])
Z([[7],[3,'tagList']])
Z([3,'text'])
Z([3,'chooseItem'])
Z([a,[3,'tagItem '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'selectedItem']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]],[[2,'?:'],[[7],[3,'isGoodsType']],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'selectedItem']],[3,'text']],[[6],[[7],[3,'item']],[3,'text']]],[1,'selected'],[1,'']],[1,'selected']],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,3]],[1,1]],[1,'middle'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_28=true;
var x=['./paotui/modules/component/tagList/tagList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_28_1()
var bUW=_n('view')
_rz(z,bUW,'class',0,e,s,gg)
var oVW=_v()
_(bUW,oVW)
var xWW=function(fYW,oXW,cZW,gg){
var o2W=_mz(z,'view',['bind:tap',3,'class',1,'data-value',2],[],fYW,oXW,gg)
var c3W=_oz(z,6,fYW,oXW,gg)
_(o2W,c3W)
_(cZW,o2W)
return cZW
}
oVW.wxXCkey=2
_2z(z,1,xWW,e,s,gg,oVW,'item','index','text')
_(r,bUW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/tagList/tagList.wxml'] = [$gwx102_XC_28, './paotui/modules/component/tagList/tagList.wxml'];else __wxAppCode__['paotui/modules/component/tagList/tagList.wxml'] = $gwx102_XC_28( './paotui/modules/component/tagList/tagList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/tagList/tagList.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"tagsContainer{flex-wrap:wrap}\n.",[1],"tagItem,.",[1],"tagsContainer{align-items:center;display:flex}\n.",[1],"tagItem{border:",[0,1]," solid #d3d3d3;border-radius:",[0,6],";color:#333;font-size:",[0,24],";height:",[0,60],";justify-content:center;line-height:",[0,40],";margin-bottom:",[0,18],";width:calc(33% - ",[0,12],")}\n.",[1],"tagItem.",[1],"selected{background-color:#ffde1833;border:",[0,1]," solid #ffde18;font-weight:700}\n.",[1],"tagItem.",[1],"disabled{background-color:#fff;border-color:#ccc;color:#ccc}\n.",[1],"middle{margin-left:",[0,12],";margin-right:",[0,12],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/tagList/tagList.wxss:1:734)",{path:"./paotui/modules/component/tagList/tagList.wxss"});
}