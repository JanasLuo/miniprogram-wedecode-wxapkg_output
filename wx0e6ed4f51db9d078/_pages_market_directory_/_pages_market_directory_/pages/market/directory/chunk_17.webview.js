$gwx33_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_8 || [];
function gz$gwx33_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'db_return_app'])
Z([3,'auth_layout'])
Z([3,'auth_top'])
Z([3,'top_title'])
Z([3,'授权头像昵称'])
Z([3,'top_guide'])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'authConfig']],[[6],[[7],[3,'authConfig']],[3,'guideTitle']]],[[6],[[7],[3,'authConfig']],[3,'guideTitle']],[1,'为了确保您顺利领取奖励，请确认头像和昵称']]])
Z([3,'auth_box_layout auth_avatar_layout'])
Z([3,'step step_one'])
Z([3,'第一步'])
Z([3,'auth_guide'])
Z([3,'👇点击下方头像框 选择授权微信头像'])
Z([3,'tapCheckLogin'])
Z([3,'auth_content'])
Z([3,'onChooseAvatar'])
Z([3,'avatar-wrapper'])
Z([3,'chooseAvatar'])
Z([3,'avatar'])
Z([[2,'||'],[[7],[3,'avatarUrl']],[[7],[3,'defaultAvatarUrl']]])
Z([3,'auth_box_layout auth_nick_layout'])
Z([3,'step step_two'])
Z([3,'第二步'])
Z(z[10])
Z([3,'👇点击下方输入框 选择授权微信昵称'])
Z(z[12])
Z([3,'auth_content nick_input_box'])
Z([3,'nick_input_label'])
Z([3,'昵称'])
Z([3,'changeUserNick'])
Z([3,'nick_input'])
Z([3,'请输入昵称'])
Z([3,'nickname'])
Z([3,'auth_submit_box'])
Z([3,'submit'])
Z([a,[3,'auth_submit_button '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'avatarUrl']]],[[2,'!'],[[7],[3,'nickName']]]],[1,'submit_opacty'],[1,'']]])
Z([3,'确认提交'])
Z([[2,'&&'],[[7],[3,'authConfig']],[[6],[[7],[3,'authConfig']],[3,'guideWord']]])
Z([3,'auth_guide auth_guide_bottom'])
Z([a,[[6],[[7],[3,'authConfig']],[3,'guideWord']]])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_8=true;
var x=['./pages/market/directory/publicauthorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_8_1()
var oFX=_n('perinfo-protect-float')
_(r,oFX)
var cGX=_n('returnApp')
_rz(z,cGX,'clazz',0,e,s,gg)
_(r,cGX)
var oHX=_n('view')
_rz(z,oHX,'class',1,e,s,gg)
var aJX=_n('view')
_rz(z,aJX,'class',2,e,s,gg)
var tKX=_n('view')
_rz(z,tKX,'class',3,e,s,gg)
var eLX=_oz(z,4,e,s,gg)
_(tKX,eLX)
_(aJX,tKX)
var bMX=_n('view')
_rz(z,bMX,'class',5,e,s,gg)
var oNX=_oz(z,6,e,s,gg)
_(bMX,oNX)
_(aJX,bMX)
_(oHX,aJX)
var xOX=_n('view')
_rz(z,xOX,'class',7,e,s,gg)
var oPX=_n('view')
_rz(z,oPX,'class',8,e,s,gg)
var fQX=_oz(z,9,e,s,gg)
_(oPX,fQX)
_(xOX,oPX)
var cRX=_n('view')
_rz(z,cRX,'class',10,e,s,gg)
var hSX=_oz(z,11,e,s,gg)
_(cRX,hSX)
_(xOX,cRX)
var oTX=_mz(z,'view',['bind:tap',12,'class',1],[],e,s,gg)
var cUX=_mz(z,'button',['bind:chooseavatar',14,'class',1,'openType',2],[],e,s,gg)
var oVX=_mz(z,'cimage',['class',17,'src',1],[],e,s,gg)
_(cUX,oVX)
_(oTX,cUX)
_(xOX,oTX)
_(oHX,xOX)
var lWX=_n('view')
_rz(z,lWX,'class',19,e,s,gg)
var aXX=_n('view')
_rz(z,aXX,'class',20,e,s,gg)
var tYX=_oz(z,21,e,s,gg)
_(aXX,tYX)
_(lWX,aXX)
var eZX=_n('view')
_rz(z,eZX,'class',22,e,s,gg)
var b1X=_oz(z,23,e,s,gg)
_(eZX,b1X)
_(lWX,eZX)
var o2X=_mz(z,'view',['bind:tap',24,'class',1],[],e,s,gg)
var x3X=_n('span')
_rz(z,x3X,'class',26,e,s,gg)
var o4X=_oz(z,27,e,s,gg)
_(x3X,o4X)
_(o2X,x3X)
var f5X=_mz(z,'input',['bind:change',28,'class',1,'placeholder',2,'type',3],[],e,s,gg)
_(o2X,f5X)
_(lWX,o2X)
_(oHX,lWX)
var c6X=_n('view')
_rz(z,c6X,'class',32,e,s,gg)
var h7X=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var o8X=_oz(z,35,e,s,gg)
_(h7X,o8X)
_(c6X,h7X)
_(oHX,c6X)
var lIX=_v()
_(oHX,lIX)
if(_oz(z,36,e,s,gg)){lIX.wxVkey=1
var c9X=_n('view')
_rz(z,c9X,'class',37,e,s,gg)
var o0X=_oz(z,38,e,s,gg)
_(c9X,o0X)
_(lIX,c9X)
}
lIX.wxXCkey=1
_(r,oHX)
var lAY=_mz(z,'view',['bindanimationend',39,'class',1],[],e,s,gg)
_(r,lAY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/publicauthorize/index.wxml'] = [$gwx33_XC_8, './pages/market/directory/publicauthorize/index.wxml'];else __wxAppCode__['pages/market/directory/publicauthorize/index.wxml'] = $gwx33_XC_8( './pages/market/directory/publicauthorize/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/directory/publicauthorize/index.wxss'] = setCssToHead(["body{background-image:url(\x22https://images3.c-ctrip.com/marketing/2022/11/authorize/auth_bg.png\x22);background-position:50%;background-repeat:no-repeat;background-size:100%;height:100%;overflow-x:hidden!important;overflow-y:hidden!important}\n#myCanvas{bottom:",[0,-999999],";position:absolute}\n.",[1],"auth_layout{margin:0 auto;text-align:center;width:",[0,670],"}\n.",[1],"auth_top{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.",[1],"auth_top .",[1],"top_title{color:#0080ff;font-size:",[0,39],";font-weight:700;margin:",[0,70]," auto ",[0,15],";text-align:center;width:100%}\n.",[1],"auth_top .",[1],"top_guide{color:#013772;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,34],";margin-bottom:",[0,30],";width:100%}\n.",[1],"auth_box_layout{align-items:center;background:#fff;border-radius:",[0,36],";display:flex;flex-direction:column;justify-content:center;margin:",[0,40]," auto;width:",[0,668],"}\n.",[1],"auth_box_layout .",[1],"step{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600;margin:",[0,30]," auto ",[0,10],";position:relative;text-align:center}\n.",[1],"auth_box_layout .",[1],"step::before{left:",[0,-40],"}\n.",[1],"auth_box_layout .",[1],"step::after,.",[1],"auth_box_layout .",[1],"step::before{background:linear-gradient(0deg,#88c6fa,#fff);border-radius:",[0,29],";bottom:0;content:\x22 \x22;height:",[0,4],";margin:auto;position:absolute;top:0;width:",[0,28],"}\n.",[1],"auth_box_layout .",[1],"step::after{right:",[0,-40],"}\n.",[1],"auth_box_layout .",[1],"auth_guide{color:#333;font-family:AppleColorEmoji;font-size:",[0,26],";font-weight:400;line-height:",[0,34],"}\n.",[1],"auth_box_layout .",[1],"auth_content{margin:",[0,40]," auto}\n.",[1],"auth_box_layout .",[1],"auth_content .",[1],"avatar-wrapper{background:#f4f4f4;border-radius:",[0,8],";height:",[0,100],";margin:0;outline:none;padding:0;width:",[0,100],"}\n.",[1],"auth_box_layout .",[1],"nick_input_box{background:#f2f8fe;border:",[0,1]," solid #5678a8;border-radius:",[0,8],";height:",[0,80],"}\n.",[1],"auth_box_layout .",[1],"nick_input_box,.",[1],"nick_input_label{align-items:center;display:flex;justify-content:center}\n.",[1],"nick_input_label{width:",[0,150],"}\n.",[1],"nick_input,.",[1],"nick_input_label{color:#333;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:100%}\n.",[1],"nick_input{border:none;box-sizing:border-box;outline:none;padding-left:",[0,100],";text-align:left;width:",[0,457],"}\n.",[1],"avatar wx-image,.",[1],"avatar-wrapper .",[1],"avatar{display:flex;height:100%;width:100%}\n.",[1],"auth_submit_box{width:100%}\n.",[1],"auth_submit_box,.",[1],"auth_submit_box .",[1],"auth_submit_button{align-items:center;display:flex;justify-content:center}\n.",[1],"auth_submit_box .",[1],"auth_submit_button{background:#0086f6;border-radius:",[0,12],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;height:",[0,88],";letter-spacing:",[0,1],";width:",[0,360],"}\n.",[1],"auth_guide{color:#013772;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";text-align:center;width:100%}\n.",[1],"auth_guide_bottom{margin-top:",[0,150],"}\n.",[1],"submit_opacty{background:rgba(0,134,246,.6)!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/directory/publicauthorize/index.wxss:1:2100)",{path:"./pages/market/directory/publicauthorize/index.wxss"});
}