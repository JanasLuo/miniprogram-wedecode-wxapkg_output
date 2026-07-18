var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/asyncCom/components/StockItemCell.json'] = {"component":true,"usingComponents":{"stock-item-chart":"/pages/portfolioSbg/components/StockItemChart","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"stock-item-chart":"view"}};
		__wxAppCode__['pages/asyncCom/components/followGuide.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/components/navBar/index.json'] = {"component":true,"usingComponents":{"navbar":"/pages/asyncCom/st-components/mp/Navbar/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/components/privpopup.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/components/subscribeGuide.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.json'] = {"component":true,"usingComponents":{"weixin-launch-weapp-com":"/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.json'] = {"component":true,"usingComponents":{"uninterest":"/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index","market-icon":"/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.json'] = {"component":true,"usingComponents":{"redpoint":"/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.json'] = {"component":true,"usingComponents":{"card":"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card","task-mask":"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-task/components/task/donePop.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-task/components/task/index.json'] = {"component":true,"usingComponents":{"count-down":"/pages/asyncCom/stockfe-act-ui/h5/count-down/index","guide":"/pages/asyncCom/stockfe-act-ui/h5/guide/index","bubble":"/pages/asyncCom/stockfe-act-ui/mp/bubble/index","snackbar":"/pages/asyncCom/stockfe-act-ui/h5/snackbar/index","new-bubble":"/pages/asyncCom/st-act-task/components/task/newBubble","new-guide":"/pages/asyncCom/st-act-task/components/task/newGuide","done-pop":"/pages/asyncCom/st-act-task/components/task/donePop","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-task/components/task/newBubble.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-act-task/components/task/newGuide.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-choose-recommend/components/recommend/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-components/mp/Navbar/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-delivery-guide-subscribe/src/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-semi-modal/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/index.json'] = {"component":true,"usingComponents":{"redbag":"/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/index.json'] = {"component":true,"usingComponents":{"close-confirm":"/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm","animation":"/pages/common/lottie","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"animation":"view"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/Index.json'] = {"componentGenerics":{"scoped-slots-default":true},"component":true,"usingComponents":{"bulletin-bar":"/pages/asyncCom/stock-base-marquee/components/bulletinBar","rest-notice-dialog":"/pages/asyncCom/stock-base-marquee/components/restNoticeDialog","other-notice-dialog":"/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBar.json'] = {"component":true,"usingComponents":{"bar-swiper":"/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/dialogAdv.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.json'] = {"component":true,"usingComponents":{"rest-calendar":"/pages/asyncCom/stock-base-marquee/components/restCalendar","tab-bar":"/pages/asyncCom/stock-base-marquee/components/tabbar/mp","swiper-dots":"/pages/asyncCom/stock-base-marquee/components/swiperDots","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/restCalendar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/restNoticeDialog.json'] = {"component":true,"usingComponents":{"market-swiper":"/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/swiperDots.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-base-marquee/components/tabbar/mp.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/action-sheet/index.json'] = {"component":true,"usingComponents":{"popup":"/pages/asyncCom/stock-ui/mp/mp-popup/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/custom-input/index.json'] = {"component":true,"usingComponents":{"number-keyboard":"/pages/asyncCom/stock-ui/mp/number-keyboard/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/mp-popup/index.json'] = {"component":true,"usingComponents":{"overlay":"/pages/asyncCom/stock-ui/mp/overlay/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/index.json'] = {"component":true,"usingComponents":{"key":"/pages/asyncCom/stock-ui/mp/number-keyboard/key","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/key.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/asyncCom/stock-ui/mp/overlay/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/button/index.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/count-down/index.json'] = {"componentGenerics":{"scoped-slots-slot-text":true},"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/guide/index.json'] = {"component":true,"usingComponents":{"icon":"/pages/asyncCom/stockfe-act-ui/h5/icon/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/icon/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/snackbar/index.json'] = {"component":true,"usingComponents":{"icon":"/pages/asyncCom/stockfe-act-ui/h5/icon/index","button":"/pages/asyncCom/stockfe-act-ui/h5/button/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/asyncCom/stockfe-act-ui/mp/bubble/index.json'] = {"component":true,"usingComponents":{"icon":"/pages/asyncCom/stockfe-act-ui/h5/icon/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/common/vendor"],{e4b0:function(e,n,t){var r=t("a34a"),a=t.n(r),s=t("ba67"),o=t("5fb0"),c=t.n(o),u=t("b7e2");function i(e,n,t,r,a,s,o){try{var c=e[s](o),u=c.value}catch(e){return void t(e)}c.done?n(u):Promise.resolve(u).then(r,a)}function f(e){return function(){var n=this,t=arguments;return new Promise((function(r,a){var s=e.apply(n,t);function o(e){i(s,r,a,o,c,"next",e)}function c(e){i(s,r,a,o,c,"throw",e)}o(void 0)}))}}var p="OdP96fM_eFHulIca3yZEdLpzqNStStx8tHeZuy18GU4";n.a={methods:{showSubAbt:function(){return f(a.a.mark((function e(){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e,n){s.a.getAbtInfo("xcx_news_subscribe_message_abt",{scenes:6}).then((function(n){e(n)}))}));case 2:return n=e.sent,e.abrupt("return",n);case 4:case"end":return e.stop()}}),e)})))()},informationTabCall:function(){var e=this;return f(a.a.mark((function n(){return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,c.a.get(!0,function(){var n=f(a.a.mark((function n(t){var r,s,o,c,i,b,w;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(r=+t.subscribe,s=wx.getStorageSync("informationShowGuide")||{},o="blank",c=!1,i=s.time||0,r){n.next=13;break}return n.next=8,e.showSubAbt();case 8:b=n.sent,w=b&&b.data[0]&&b.data[0].report_info||{},u.a.reportMTAData({eventName:"yy.xcx_news_subscribe_message_abt",report_info:w}),"xcxnews"===(o=b&&b.data[0]&&b.data[0].version||"blank")&&Date.now()-i>86400?(wx.requestSubscribeMessage({tmplIds:[p],success:function(){var e=f(a.a.mark((function e(n){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:"accept"===n[p]?u.a.reportMTAData({eventName:"yy.xcx_news_subscribe_message_success_callback",report_info:w}):u.a.reportMTAData({eventName:"yy.xcx_news_subscribe_message_reject_callback",report_info:w});case 1:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}(),fail:function(){var e=f(a.a.mark((function e(n){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case 1:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}()}),c=!0):Date.now()-i<86400?c=!1:Date.now()-i>86400&&(c=!0);case 13:wx.setStorageSync("informationShowGuide",{showType:o,showFlag:c,time:c?Date.now():i});case 14:case"end":return n.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}());case 2:case"end":return n.stop()}}),n)})))()}}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/st-act-premotes/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/common/vendor"],{"11c4":function(t,n,e){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function o(t,n){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);n&&(r=r.filter((function(n){return Object.getOwnPropertyDescriptor(t,n).enumerable}))),e.push.apply(e,r)}return e}function c(t){for(var n=1;n<arguments.length;n++){var e=null!=arguments[n]?arguments[n]:{};n%2?o(Object(e),!0).forEach((function(n){i(t,n,e[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):o(Object(e)).forEach((function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(e,n))}))}return t}function i(t,n,e){return(n=function(t){var n=function(t,n){if("object"!==r(t)||null===t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var o=e.call(t,n||"default");if("object"!==r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===n?String:Number)(t)}(t,"string");return"symbol"===r(n)?n:String(n)}(n))in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}e.d(n,"a",(function(){return a}));var u=function(t,n){var e={title:"打开微证券",desc:"点击前往微证券小程序查看",miniPath:encodeURIComponent(t),appId:"wx4eff699c2e813ab6",btnBackGroundColor:"#2470EB",logo:"https://wzq.gtimg.com/resources/images/zxg_logo.png"};n&&(e=c(c({},e),n));var r=encodeURIComponent(JSON.stringify(e));return"/pages/lct_web/index?varStorageStr=".concat(r,"&mini_path=jv_miniprogram")},a=function(t,n){var e=0;n&&(e=1e3),setTimeout((function(){var e,r,o;null===(e=window)||void 0===e||null===(r=e.__UNION_BRIDGE__)||void 0===r||null===(o=r.sdk)||void 0===o||o.navigateTo({url:u(t,null),success:function(){n&&history.go(-2)}})}),e)}},"182c":function(t,n,e){e.d(n,"a",(function(){return r}));var r="stock/delivery-has-clicked-delivery-info"},6854:function(t,n,e){e.d(n,"b",(function(){return m})),e.d(n,"a",(function(){return y}));var r=e("a34a"),o=e.n(r),c=getApp().globalData.WxRequest,i=(e("c73c"),e("9051")),u=e("52a4"),a=function(t,n,e,r){return new(e||(e=Promise))((function(o,c){function i(t){try{a(r.next(t))}catch(t){c(t)}}function u(t){try{a(r.throw(t))}catch(t){c(t)}}function a(t){t.done?o(t.value):function(t){return t instanceof e?t:new e((function(n){n(t)}))}(t.value).then(i,u)}a((r=r.apply(t,n||[])).next())}))},s="mp"!==i.e.ENV?location.host:"wzq.tenpay.com",f="https://".concat(s,"/"),p="svr/activity/simple_activity/new_customer_home",l={headers:{"Content-Type":"application/json"}},v={method:"GET"},m=function(t){return a(void 0,void 0,void 0,o.a.mark((function n(){return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",c("".concat("https://wzq.tenpay.com","/svr/user/user_service/get_wx_menu"),t,v));case 1:case"end":return n.stop()}}),n)})))},y=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return i.e.request(f+p,u.c.POST,Object.assign(Object.assign({},t),{scene:""}),l).then((function(t){return t})).catch((function(t){return t}))}},8786:function(t,n,e){e.d(n,"b",(function(){return p})),e.d(n,"a",(function(){return l}));var r=e("a34a"),o=e.n(r),c=e("9051"),i=e("52a4");function u(t,n,e,r,o,c,i){try{var u=t[c](i),a=u.value}catch(t){return void e(t)}u.done?n(a):Promise.resolve(a).then(r,o)}function a(t){return function(){var n=this,e=arguments;return new Promise((function(r,o){var c=t.apply(n,e);function i(t){u(c,r,o,i,a,"next",t)}function a(t){u(c,r,o,i,a,"throw",t)}i(void 0)}))}}var s,f="https://proxy.finance.qq.com/ifzqfinance",p=(s=a(o.a.mark((function t(n){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",c.e.request("".concat(f,"/stock/notice/ipo/search"),i.c.GET,n));case 1:case"end":return t.stop()}}),t)}))),function(t){return s.apply(this,arguments)}),l=function(){var t=a(o.a.mark((function t(n){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",c.e.request("".concat(f,"/stock/notice/NewConvertibleBond/getCalendarList"),i.c.GET,n));case 1:case"end":return t.stop()}}),t)})));return function(n){return t.apply(this,arguments)}}()},d657:function(t,n,e){e.d(n,"a",(function(){return i}));var r=e("9051"),o=e("c73c"),c=e.n(o),i=function(){var t;if(r.e.ENV!==r.a.MP)return null===(t=c()().os)||void 0===t?void 0:t.ios;try{var n=(wx.getDeviceInfo&&wx.getDeviceInfo()||wx.getSystemInfoSync()).platform;return"ios"===(void 0===n?"":n)}catch(t){return!1}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/st-act-premotes/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/st-act-task/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var _typeof3=require("../../../../@babel/runtime/helpers/typeof");!function(){(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-task/common/vendor"],{"0b16":function(t,e,r){var i=r("9d88");function s(){this.protocol=null,this.slashes=null,this.auth=null,this.host=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.query=null,this.pathname=null,this.path=null,this.href=null}var a=/^([a-z0-9.+-]+:)/i,n=/:[0-9]*$/,o=/^(\/\/?(?!\/)[^?\s]*)(\?[^\s]*)?$/,h=["{","}","|","\\","^","`"].concat(["<",">",'"',"`"," ","\r","\n","\t"]),l=["'"].concat(h),p=["%","/","?",";","#"].concat(l),f=["/","?","#"],c=/^[+a-z0-9A-Z_-]{0,63}$/,m=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,u={javascript:!0,"javascript:":!0},d={javascript:!0,"javascript:":!0},y={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},g=r("72bf");function v(t,e,r){if(t&&"object"==_typeof3(t)&&t instanceof s)return t;var i=new s;return i.parse(t,e,r),i}s.prototype.parse=function(t,e,r){if("string"!=typeof t)throw new TypeError("Parameter 'url' must be a string, not "+_typeof3(t));var s=t.indexOf("?"),n=-1!==s&&s<t.indexOf("#")?"?":"#",h=t.split(n);h[0]=h[0].replace(/\\/g,"/");var v=t=h.join(n);if(v=v.trim(),!r&&1===t.split("#").length){var b=o.exec(v);if(b)return this.path=v,this.href=v,this.pathname=b[1],b[2]?(this.search=b[2],this.query=e?g.parse(this.search.substr(1)):this.search.substr(1)):e&&(this.search="",this.query={}),this}var x=a.exec(v);if(x){var P=(x=x[0]).toLowerCase();this.protocol=P,v=v.substr(x.length)}if(r||x||v.match(/^\/\/[^@/]+@[^@/]+/)){var S="//"===v.substr(0,2);S&&(!x||!d[x])&&(v=v.substr(2),this.slashes=!0)}if(!d[x]&&(S||x&&!y[x])){for(var E=-1,C=0;C<f.length;C++){-1!==(A=v.indexOf(f[C]))&&(-1===E||A<E)&&(E=A)}var _,k;-1!==(k=-1===E?v.lastIndexOf("@"):v.lastIndexOf("@",E))&&(_=v.slice(0,k),v=v.slice(k+1),this.auth=decodeURIComponent(_)),E=-1;for(C=0;C<p.length;C++){var A;-1!==(A=v.indexOf(p[C]))&&(-1===E||A<E)&&(E=A)}-1===E&&(E=v.length),this.host=v.slice(0,E),v=v.slice(E),this.parseHost(),this.hostname=this.hostname||"";var T="["===this.hostname[0]&&"]"===this.hostname[this.hostname.length-1];if(!T)for(var M=this.hostname.split(/\./),D=(C=0,M.length);C<D;C++){var w=M[C];if(w&&!w.match(c)){for(var F="",I=0,V=w.length;I<V;I++)w.charCodeAt(I)>127?F+="x":F+=w[I];if(!F.match(c)){var B=M.slice(0,C),R=M.slice(C+1),L=w.match(m);L&&(B.push(L[1]),R.unshift(L[2])),R.length&&(v="/"+R.join(".")+v),this.hostname=B.join(".");break}}}this.hostname.length>255?this.hostname="":this.hostname=this.hostname.toLowerCase(),T||(this.hostname=i.toASCII(this.hostname));var O=this.port?":"+this.port:"",z=this.hostname||"";this.host=z+O,this.href+=this.host,T&&(this.hostname=this.hostname.substr(1,this.hostname.length-2),"/"!==v[0]&&(v="/"+v))}if(!u[P])for(C=0,D=l.length;C<D;C++){var G=l[C];if(-1!==v.indexOf(G)){var N=encodeURIComponent(G);N===G&&(N=escape(G)),v=v.split(G).join(N)}}var j=v.indexOf("#");-1!==j&&(this.hash=v.substr(j),v=v.slice(0,j));var H=v.indexOf("?");if(-1!==H?(this.search=v.substr(H),this.query=v.substr(H+1),e&&(this.query=g.parse(this.query)),v=v.slice(0,H)):e&&(this.search="",this.query={}),v&&(this.pathname=v),y[P]&&this.hostname&&!this.pathname&&(this.pathname="/"),this.pathname||this.search){O=this.pathname||"";var q=this.search||"";this.path=O+q}return this.href=this.format(),this},s.prototype.format=function(){var t=this.auth||"";t&&(t=(t=encodeURIComponent(t)).replace(/%3A/i,":"),t+="@");var e=this.protocol||"",r=this.pathname||"",i=this.hash||"",s=!1,a="";this.host?s=t+this.host:this.hostname&&(s=t+(-1===this.hostname.indexOf(":")?this.hostname:"["+this.hostname+"]"),this.port&&(s+=":"+this.port)),this.query&&"object"==_typeof3(this.query)&&Object.keys(this.query).length&&(a=g.stringify(this.query,{arrayFormat:"repeat",addQueryPrefix:!1}));var n=this.search||a&&"?"+a||"";return e&&":"!==e.substr(-1)&&(e+=":"),this.slashes||(!e||y[e])&&!1!==s?(s="//"+(s||""),r&&"/"!==r.charAt(0)&&(r="/"+r)):s||(s=""),i&&"#"!==i.charAt(0)&&(i="#"+i),n&&"?"!==n.charAt(0)&&(n="?"+n),e+s+(r=r.replace(/[?#]/g,(function(t){return encodeURIComponent(t)})))+(n=n.replace("#","%23"))+i},s.prototype.resolve=function(t){return this.resolveObject(v(t,!1,!0)).format()},s.prototype.resolveObject=function(t){if("string"==typeof t){var e=new s;e.parse(t,!1,!0),t=e}for(var r=new s,i=Object.keys(this),a=0;a<i.length;a++){var n=i[a];r[n]=this[n]}if(r.hash=t.hash,""===t.href)return r.href=r.format(),r;if(t.slashes&&!t.protocol){for(var o=Object.keys(t),h=0;h<o.length;h++){var l=o[h];"protocol"!==l&&(r[l]=t[l])}return y[r.protocol]&&r.hostname&&!r.pathname&&(r.pathname="/",r.path=r.pathname),r.href=r.format(),r}if(t.protocol&&t.protocol!==r.protocol){if(!y[t.protocol]){for(var p=Object.keys(t),f=0;f<p.length;f++){var c=p[f];r[c]=t[c]}return r.href=r.format(),r}if(r.protocol=t.protocol,t.host||d[t.protocol])r.pathname=t.pathname;else{for(var m=(t.pathname||"").split("/");m.length&&!(t.host=m.shift()););t.host||(t.host=""),t.hostname||(t.hostname=""),""!==m[0]&&m.unshift(""),m.length<2&&m.unshift(""),r.pathname=m.join("/")}if(r.search=t.search,r.query=t.query,r.host=t.host||"",r.auth=t.auth,r.hostname=t.hostname||t.host,r.port=t.port,r.pathname||r.search){var u=r.pathname||"",g=r.search||"";r.path=u+g}return r.slashes=r.slashes||t.slashes,r.href=r.format(),r}var v=r.pathname&&"/"===r.pathname.charAt(0),b=t.host||t.pathname&&"/"===t.pathname.charAt(0),x=b||v||r.host&&t.pathname,P=x,S=r.pathname&&r.pathname.split("/")||[],E=(m=t.pathname&&t.pathname.split("/")||[],r.protocol&&!y[r.protocol]);if(E&&(r.hostname="",r.port=null,r.host&&(""===S[0]?S[0]=r.host:S.unshift(r.host)),r.host="",t.protocol&&(t.hostname=null,t.port=null,t.host&&(""===m[0]?m[0]=t.host:m.unshift(t.host)),t.host=null),x=x&&(""===m[0]||""===S[0])),b)r.host=t.host||""===t.host?t.host:r.host,r.hostname=t.hostname||""===t.hostname?t.hostname:r.hostname,r.search=t.search,r.query=t.query,S=m;else if(m.length)S||(S=[]),S.pop(),S=S.concat(m),r.search=t.search,r.query=t.query;else if(null!=t.search){if(E)r.host=S.shift(),r.hostname=r.host,(T=!!(r.host&&r.host.indexOf("@")>0)&&r.host.split("@"))&&(r.auth=T.shift(),r.hostname=T.shift(),r.host=r.hostname);return r.search=t.search,r.query=t.query,(null!==r.pathname||null!==r.search)&&(r.path=(r.pathname?r.pathname:"")+(r.search?r.search:"")),r.href=r.format(),r}if(!S.length)return r.pathname=null,r.search?r.path="/"+r.search:r.path=null,r.href=r.format(),r;for(var C=S.slice(-1)[0],_=(r.host||t.host||S.length>1)&&("."===C||".."===C)||""===C,k=0,A=S.length;A>=0;A--)"."===(C=S[A])?S.splice(A,1):".."===C?(S.splice(A,1),k++):k&&(S.splice(A,1),k--);if(!x&&!P)for(;k--;k)S.unshift("..");x&&""!==S[0]&&(!S[0]||"/"!==S[0].charAt(0))&&S.unshift(""),_&&"/"!==S.join("/").substr(-1)&&S.push("");var T,M=""===S[0]||S[0]&&"/"===S[0].charAt(0);E&&(r.hostname=M?"":S.length?S.shift():"",r.host=r.hostname,(T=!!(r.host&&r.host.indexOf("@")>0)&&r.host.split("@"))&&(r.auth=T.shift(),r.hostname=T.shift(),r.host=r.hostname));return(x=x||r.host&&S.length)&&!M&&S.unshift(""),S.length>0?r.pathname=S.join("/"):(r.pathname=null,r.path=null),(null!==r.pathname||null!==r.search)&&(r.path=(r.pathname?r.pathname:"")+(r.search?r.search:"")),r.auth=t.auth||r.auth,r.slashes=r.slashes||t.slashes,r.href=r.format(),r},s.prototype.parseHost=function(){var t=this.host,e=n.exec(t);e&&(":"!==(e=e[0])&&(this.port=e.substr(1)),t=t.substr(0,t.length-e.length)),t&&(this.hostname=t)},e.parse=v,e.resolve=function(t,e){return v(t,!1,!0).resolve(e)},e.resolveObject=function(t,e){return t?v(t,!1,!0).resolveObject(e):e},e.format=function(t){return"string"==typeof t&&(t=v(t)),t instanceof s?t.format():s.prototype.format.call(t)},e.Url=s},"14f3":function(t,e,r){e.a={2:{"/choose/index":{type:"guide",text:"成功添加热股，返回拆现金红包"},"/hot":{type:"guide",text:function(t){var e=t.rewardDesc;return"添加一只热搜股票到自选，得".concat(e||"奖励")},event:"add_stock"},"/trade/stock_detail.shtml":{type:"bubble",text:function(t){return t.invalid?"已经在你的自选啦，去看看其他股票":"加自选即完成任务"},selector:".yy-task-add",delay:.5,event:"add_stock"}},3:{"/account/index":{type:"bubble",text:"点击进行设置",selector:".yy-task-account-bubble",delay:.8,direction:"left",left:"10px"},"/account/setting_subscribe":{type:"bubble",text:"点击开启大盘提醒",selector:".yy-task-sti-subs-bubble",direction:"right",right:"20px",event:"open_service"}},4:{"/community/hotsubjects":{type:"guide",text:function(t){var e=t.rewardDesc;return"点赞一条社区评论，得".concat(e||"奖励")},event:"like_post"}},5:{"/information/index":{type:"guide",text:function(t){var e=t.rewardDesc;return"阅读一篇资讯，可获得".concat(e||"奖励")}},"/information/subject":{type:"guide",text:function(t){var e=t.rewardDesc;return"阅读一篇资讯，可获得".concat(e||"奖励")}},"/information/detail":{type:"countdown",text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},11:{"/choose/hq":{type:"countdown",duration:8,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},13:{"/account/index":{type:"bubble",text:"点击模拟炒股",selector:".yy-task-account-bubble",delay:.8,direction:"left",left:"10px"}},14:{"/strategy/index":{type:"guide",text:"查看选股卡页",event:"browse_page"}},21:{"/community/hotsubjects":{type:"bubble",text:"点击后成功发表一个帖子",selector:".yy-task-community-tiezi",delay:.8,direction:"right",right:"20px",event:"add_post",fixed:!0}},22:{type:"share",target:["/trade/stock_detail.shtml"],"/search":{type:"bubble",text:"搜索或查看任意一只股票",direction:"left",left:"20px",selector:".yy-task-choose-index-search"},"/trade/stock_detail.shtml":{type:"bubble",text:"分享到外部，可获得奖励",selector:".yy-task-share-stock",delay:.5,fixed:!0,direction:"right",right:"20px"}},24:{"/strategy/index":{type:"bubble",text:"点击【股票扫雷】进入任务",directive:"saolei_index_task"},"/strategy/risk/index":{type:"bubble",text:"点击【开启通知】完成任务",directive:"saolei_risk_task"}},25:{"/community/hotsubjects":{type:"guide",text:"点击并成功发表评论",event:"add_comment"}},28:{type:"share",target:["/information/detail"],"/information/index":{type:"guide",text:"分享一篇资讯，可获得奖励"},"/information/detail":{type:"bubble",text:"分享到外部，即可获取奖励",selector:".yy-task-info-share-tip"}},29:{type:"share",target:["/comment/detail/detail"],"/account/index":{type:"bubble",text:"点击进入社区广场页面",selector:".yy-task-account-bubble",delay:.8,direction:"left",left:"10px"},"/community/index":{type:"guide",text:"分享一个帖子，可获得奖励"},"/comment/detail/detail":{type:"bubble",text:"点击触发分享",selector:".yy-task-comment-detail",fixed:!0,direction:"right",right:"10px"}},31:{"/account/index":{type:"bubble",text:"点击进入社区广场页面",selector:".yy-task-account-bubble",delay:.8,direction:"left",left:"10px"},"/community/index":{type:"countdown",duration:5,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},44:{"/trade/stock_detail.shtml":{type:"bubble",text:"添加到自选，即可获得奖励",directive:"stock-detail-added"},"/trade/index_detail.shtml":{type:"bubble",text:"添加到自选，即可获得奖励",directive:"stock-detail-added"}},50:{type:"share",target:["/information/detail"],"/information/index":{type:"guide",text:function(t){var e=t.rewardDesc;return"分享资讯给好友，阅读后得".concat(e||"奖励")}},"/information/detail":{type:"bubble",text:function(t){var e=t.rewardDesc;return"分享资讯给好友，阅读后得".concat(e||"奖励")},selector:".yy-task-information-share",immediate:!1,snackbar:{text:"被阅读后得奖励",button:{text:"更多福利"}},linkService:!0}},51:{type:"share",target:["/trade/stock_detail.shtml","/trade/index_detail.shtml"],"/hot":{type:"guide",text:function(t){var e=t.rewardDesc;return"分享个股给好友，阅读后得".concat(e||"奖励")}},"/trade/stock_detail.shtml":{type:"bubble",text:function(t){var e=t.rewardDesc;return"分享被阅读后，得".concat(e||"奖励")},selector:".yy-task-share-stock",delay:.5,snackbar:{text:"被阅读后得奖励",button:{text:"更多福利"}},immediate:!1,linkService:!0},"/trade/index_detail.shtml":{type:"bubble",text:function(t){var e=t.rewardDesc;return"分享被阅读后，得".concat(e||"奖励")},selector:".yy-task-share-stock",delay:.5,snackbar:{text:"被阅读后得奖励",button:{text:"更多福利"}},immediate:!1,linkService:!0}},55:{"/hangqingxinzhai":{type:"countdown",duration:8,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},56:{"/choose/hq":{type:"countdown",duration:5,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},57:{"/account/index":{type:"bubble",text:"去【社区广场】完成任务",selector:".yy-task-account-bubble",delay:.8},"/community/index":{type:"guide",text:"点「关注」即可完成任务",event:"follow_user"},"/comment/detail/detail":{type:"bubble",text:"点击触发分享"}},58:{"/strategy/concept/index":{type:"guide",text:function(t){var e=t.rewardDesc;return"点击任意题材热点阅读，得".concat(e||"奖励")}},"/strategy/concept/detail":{type:"countdown",duration:5,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},59:{"/strategy/risk/index":{type:"countdown",duration:5,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")}}},60:{"/strategy/system/index":{type:"guide",text:function(t){var e=t.rewardDesc;return"策略个股加自选，得".concat(e||"奖励")},event:"add_stock"},"/strategy/system/detail":{type:"guide",text:function(t){var e=t.rewardDesc;return"策略个股加自选，得".concat(e||"奖励")},event:"add_stock"},"/trade/stock_detail.shtml":{type:"bubble",text:function(t){var e=t.invalid,r=t.rewardDesc;return e?"已经在你的自选啦，去看看其他股票":"股票加自选，得".concat(r||"奖励")},selector:".yy-task-add",delay:.6,event:"add_stock",direction:"right",right:"20px"}},65:{"/account/setting_subscribe":{type:"bubble",text:function(t){var e=t.rewardDesc;return"订阅微证券早报，得".concat(e||"奖励")},selector:".yy-task-bubble-gszb",delay:.5,direction:"right",right:"20px",event:"open_service"}},67:{"/information/index":{type:"countdown",duration:10,text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")},paused:!0},"/information/videoDetail":{type:"countdown",text:function(t){var e=t.rewardDesc;return"".concat(e?"+".concat(e):"得奖励")},paused:!0}}}},"3c35":function(t,e){(function(e){t.exports=e}).call(this,{})},"784d":function(t,e,r){r.d(e,"c",(function(){return u})),r.d(e,"e",(function(){return d})),r.d(e,"a",(function(){return y})),r.d(e,"b",(function(){return g})),r.d(e,"d",(function(){return v}));var i=r("a34a"),s=r.n(i),a=r("9051"),n=r("c73c"),o=(r.n(n),r("5684")),h=function(t,e,r,i){return new(r||(r=Promise))((function(s,a){function n(t){try{h(i.next(t))}catch(t){a(t)}}function o(t){try{h(i.throw(t))}catch(t){a(t)}}function h(t){t.done?s(t.value):function(t){return t instanceof r?t:new r((function(e){e(t)}))}(t.value).then(n,o)}h((i=i.apply(t,e||[])).next())}))},l="mp"!==a.e.ENV?location.host:"wzq.tenpay.com",p="https://".concat(l,"/"),f="cgi-bin/querypriceremind.fcgi",c="svr/activity/simple_activity/new_customer_taskdone";var m={headers:{"Content-Type":"application/json"}},u=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return a.e.request(p+f,a.c.POST,Object.assign({},t)).then((function(t){var e;return null!==(e=t.qlist)&&void 0!==e&&e.length?1:0})).catch((function(t){return t}))},d=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return a.e.request(p+c,a.c.POST,Object.assign(Object.assign({},t),{scene:""}),m).then((function(t){return t})).catch((function(t){return t}))},y=function(t){return a.e.request(p+"svr/activity/simple_activity/exchange_cash",a.c.POST,Object.assign(Object.assign({},t),{scene:""}),m).then((function(t){return t})).catch((function(t){return t}))},g=function(){return h(this,void 0,void 0,s.a.mark((function t(){var e,r;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.default.get({appid:"act",schemaid:"yy_new_custom_task"});case 2:return e=t.sent,r=e.data,t.abrupt("return",r);case 5:case"end":return t.stop()}}),t)})))},v=function(){var t={page_scene:"page_level",scene:""};return a.e.request(p+"svr/activity/simple_activity/new_customer_scene_query",a.c.POST,Object.assign({},t),m).then((function(t){return t})).catch((function(t){return t}))}},7935:function(t,e,r){var i=r("a34a"),s=r.n(i),a=r("9051");function n(t){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function o(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,i)}return r}function h(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?o(Object(r),!0).forEach((function(e){l(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):o(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function l(t,e,r){return(e=m(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function p(t,e,r,i,s,a,n){try{var o=t[a](n),h=o.value}catch(t){return void r(t)}o.done?e(h):Promise.resolve(h).then(i,s)}function f(t){return function(){var e=this,r=arguments;return new Promise((function(i,s){var a=t.apply(e,r);function n(t){p(a,i,s,n,o,"next",t)}function o(t){p(a,i,s,n,o,"throw",t)}n(void 0)}))}}function c(t,e){for(var r=0;r<e.length;r++){var i=e[r];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,m(i.key),i)}}function m(t){var e=function(t,e){if("object"!==n(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var i=r.call(t,e||"default");if("object"!==n(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===n(e)?e:String(e)}var u="mp"===a.e.ENV?"https://wzq.tenpay.com/cgi-bin/":"".concat(location.origin,"/cgi-bin/"),d="activity_share.fcgi",y=function(){return"".concat(u).concat("activity_task.fcgi","?t=").concat((new Date).getTime())},g=function(){function t(){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t)}return function(t,e,r){e&&c(t.prototype,e),r&&c(t,r),Object.defineProperty(t,"prototype",{writable:!1})}(t,[{key:"isTaskDone",value:(e=f(s.a.mark((function t(e){var r,i,n;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.actid,i=e.id,n=e.tid,t.abrupt("return",a.e.request(y(),a.c.POST,{action:"taskstatus",actid:r,id:i,tid:n}).then((function(t){return t})).catch((function(t){return t})));case 2:case"end":return t.stop()}}),t)}))),function(t){return e.apply(this,arguments)})},{key:"getTicket",value:function(){var t=f(s.a.mark((function t(e){var r;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.actid,t.abrupt("return",a.e.request(y(),a.c.POST,{action:"taskticket",actid:r}).then((function(t){return t})).catch((function(t){return t})));case 2:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()},{key:"doTask",value:function(){var t=f(s.a.mark((function t(e){var r,i,n,o;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.actid,i=e.tid,n=e.id,o=e.task_ticket,t.abrupt("return",a.e.request(y(),a.c.POST,{action:"taskdone",task_ticket:o,actid:r,tid:i,id:n}).then((function(t){return t})).catch((function(t){return t})));case 2:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()},{key:"getShareCode",value:function(){var t=f(s.a.mark((function t(e){var r,i,n;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.tid,i=e.actid,n=e.id,t.abrupt("return",a.e.request(u+d,a.c.POST,{action:"query_share_code",share_type:"task_".concat(r,"_").concat(i),extra_info:n||""}).then((function(t){return t})).catch((function(t){return t})));case 2:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()},{key:"glanceRecord",value:function(){var t=f(s.a.mark((function t(e){var r,i,n,o,l;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.share_code,i=e.share_type,n=e._share_source_,l={action:"share_code_info",share_type:i,share_code:r,task_source:"appmessage"===(o=void 0===n?"":n)?0:1},""===o&&delete l.task_source,t.abrupt("return",a.e.request(u+d,a.c.POST,h({},l)).then((function(t){return t})).catch((function(t){return t})));case 4:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()}]),t;var e}();e.a=new g},"7a76":function(t,e,r){r.d(e,"a",(function(){return g}));var i=r("a34a"),s=r.n(i),a=r("7935"),n=r("0b16"),o=r.n(n);function h(t){return(h="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function l(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,i)}return r}function p(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?l(Object(r),!0).forEach((function(e){f(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):l(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function f(t,e,r){return(e=function(t){var e=function(t,e){if("object"!==h(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var i=r.call(t,e||"default");if("object"!==h(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===h(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function c(t,e,r,i,s,a,n){try{var o=t[a](n),h=o.value}catch(t){return void r(t)}o.done?e(h):Promise.resolve(h).then(i,s)}var m,u=function(t,e,r){t.has(e)&&t.delete(e),r&&t.append(e,r)},d=function(t,e){var r=t.match(/(\?|#[^\?]*\?*|)(.*)/);if(!r)return t;var i=new URLSearchParams(r[2]);if(Array.isArray(e))e.forEach((function(t){u(i,t)}));else{var s=Object.keys(e);Array.isArray(s)&&s.forEach((function(t){u(i,t,e[t])}))}return"".concat(r[1]).concat(i.toString())},y=function(t){var e=t.url,r=t.rmParams,i=void 0===r?[]:r,s=t.addParams;if(e)return e=o.a.parse(e),i.length&&(e.search&&(e.search=d(e.search,i)),e.hash&&(e.hash=d(e.hash,i))),s&&(e.hash?e.hash=d(e.hash,s):e.search=d(e.search,s)),o.a.format(e)},g=(m=function(t){return function(){var e=this,r=arguments;return new Promise((function(i,s){var a=t.apply(e,r);function n(t){c(a,i,s,n,o,"next",t)}function o(t){c(a,i,s,n,o,"throw",t)}n(void 0)}))}}(s.a.mark((function t(e){var r,i,n,o,h;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.tid,i=e.id,n=(null==e?void 0:e.act_id)||(null==e?void 0:e.actid),t.next=4,a.a.getShareCode({tid:r,actid:n,id:i});case 4:return o=t.sent,h=o.share_code,t.abrupt("return",(function(t){var e=t.url,i=t.addParams,s=t.rmParams;return y({url:e,addParams:p({share_code:h,share_type:"task_".concat(r,"_").concat(n)},i),rmParams:s})}));case 7:case"end":return t.stop()}}),t)}))),function(t){return m.apply(this,arguments)})},"94f1":function f1(module,exports,__webpack_require__){"undefined"!=typeof navigator&&function(t,e){module.exports=e()}(0,(function(){var svgNS="http://www.w3.org/2000/svg",locationHref="",_useWebWorker=!1,initialDefaultFrame=-999999,setWebWorker=function(t){_useWebWorker=!!t},getWebWorker=function(){return _useWebWorker},setLocationHref=function(t){locationHref=t},getLocationHref=function(){return locationHref};function createTag(t){return document.createElement(t)}function extendPrototype(t,e){var r,i,s=t.length;for(r=0;r<s;r+=1)for(var a in i=t[r].prototype)Object.prototype.hasOwnProperty.call(i,a)&&(e.prototype[a]=i[a])}function getDescriptor(t,e){return Object.getOwnPropertyDescriptor(t,e)}function createProxyFunction(t){function e(){}return e.prototype=t,e}var audioControllerFactory=function(){function t(t){this.audios=[],this.audioFactory=t,this._volume=1,this._isMuted=!1}return t.prototype={addAudio:function(t){this.audios.push(t)},pause:function(){var t,e=this.audios.length;for(t=0;t<e;t+=1)this.audios[t].pause()},resume:function(){var t,e=this.audios.length;for(t=0;t<e;t+=1)this.audios[t].resume()},setRate:function(t){var e,r=this.audios.length;for(e=0;e<r;e+=1)this.audios[e].setRate(t)},createAudio:function(t){return this.audioFactory?this.audioFactory(t):window.Howl?new window.Howl({src:[t]}):{isPlaying:!1,play:function(){this.isPlaying=!0},seek:function(){this.isPlaying=!1},playing:function(){},rate:function(){},setVolume:function(){}}},setAudioFactory:function(t){this.audioFactory=t},setVolume:function(t){this._volume=t,this._updateVolume()},mute:function(){this._isMuted=!0,this._updateVolume()},unmute:function(){this._isMuted=!1,this._updateVolume()},getVolume:function(){return this._volume},_updateVolume:function(){var t,e=this.audios.length;for(t=0;t<e;t+=1)this.audios[t].volume(this._volume*(this._isMuted?0:1))}},function(){return new t}}(),createTypedArray=function(){function t(t,e){var r,i=0,s=[];switch(t){case"int16":case"uint8c":r=1;break;default:r=1.1}for(i=0;i<e;i+=1)s.push(r);return s}return"function"==typeof Uint8ClampedArray&&"function"==typeof Float32Array?function(e,r){return"float32"===e?new Float32Array(r):"int16"===e?new Int16Array(r):"uint8c"===e?new Uint8ClampedArray(r):t(e,r)}:t}();function createSizedArray(t){return Array.apply(null,{length:t})}function _typeof$6(t){return(_typeof$6="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var subframeEnabled=!0,expressionsPlugin=null,expressionsInterfaces=null,idPrefix$1="",isSafari=/^((?!chrome|android).)*safari/i.test(navigator.userAgent),_shouldRoundValues=!1,bmPow=Math.pow,bmSqrt=Math.sqrt,bmFloor=Math.floor,bmMax=Math.max,bmMin=Math.min,BMMath={};function ProjectInterface$1(){return{}}!function(){var t,e=["abs","acos","acosh","asin","asinh","atan","atanh","atan2","ceil","cbrt","expm1","clz32","cos","cosh","exp","floor","fround","hypot","imul","log","log1p","log2","log10","max","min","pow","random","round","sign","sin","sinh","sqrt","tan","tanh","trunc","E","LN10","LN2","LOG10E","LOG2E","PI","SQRT1_2","SQRT2"],r=e.length;for(t=0;t<r;t+=1)BMMath[e[t]]=Math[e[t]]}(),BMMath.random=Math.random,BMMath.abs=function(t){if("object"===_typeof$6(t)&&t.length){var e,r=createSizedArray(t.length),i=t.length;for(e=0;e<i;e+=1)r[e]=Math.abs(t[e]);return r}return Math.abs(t)};var defaultCurveSegments=150,degToRads=Math.PI/180,roundCorner=.5519;function roundValues(t){_shouldRoundValues=!!t}function bmRnd(t){return _shouldRoundValues?Math.round(t):t}function styleDiv(t){t.style.position="absolute",t.style.top=0,t.style.left=0,t.style.display="block",t.style.transformOrigin="0 0",t.style.webkitTransformOrigin="0 0",t.style.backfaceVisibility="visible",t.style.webkitBackfaceVisibility="visible",t.style.transformStyle="preserve-3d",t.style.webkitTransformStyle="preserve-3d",t.style.mozTransformStyle="preserve-3d"}function BMEnterFrameEvent(t,e,r,i){this.type=t,this.currentTime=e,this.totalTime=r,this.direction=i<0?-1:1}function BMCompleteEvent(t,e){this.type=t,this.direction=e<0?-1:1}function BMCompleteLoopEvent(t,e,r,i){this.type=t,this.currentLoop=r,this.totalLoops=e,this.direction=i<0?-1:1}function BMSegmentStartEvent(t,e,r){this.type=t,this.firstFrame=e,this.totalFrames=r}function BMDestroyEvent(t,e){this.type=t,this.target=e}function BMRenderFrameErrorEvent(t,e){this.type="renderFrameError",this.nativeError=t,this.currentTime=e}function BMConfigErrorEvent(t){this.type="configError",this.nativeError=t}function BMAnimationConfigErrorEvent(t,e){this.type=t,this.nativeError=e}var createElementID=(t=0,function(){return idPrefix$1+"__lottie_element_"+(t+=1)}),t;function HSVtoRGB(t,e,r){var i,s,a,n,o,h,l,p;switch(h=r*(1-e),l=r*(1-(o=6*t-(n=Math.floor(6*t)))*e),p=r*(1-(1-o)*e),n%6){case 0:i=r,s=p,a=h;break;case 1:i=l,s=r,a=h;break;case 2:i=h,s=r,a=p;break;case 3:i=h,s=l,a=r;break;case 4:i=p,s=h,a=r;break;case 5:i=r,s=h,a=l}return[i,s,a]}function RGBtoHSV(t,e,r){var i,s=Math.max(t,e,r),a=Math.min(t,e,r),n=s-a,o=0===s?0:n/s,h=s/255;switch(s){case a:i=0;break;case t:i=e-r+n*(e<r?6:0),i/=6*n;break;case e:i=r-t+2*n,i/=6*n;break;case r:i=t-e+4*n,i/=6*n}return[i,o,h]}function addSaturationToRGB(t,e){var r=RGBtoHSV(255*t[0],255*t[1],255*t[2]);return r[1]+=e,r[1]>1?r[1]=1:r[1]<=0&&(r[1]=0),HSVtoRGB(r[0],r[1],r[2])}function addBrightnessToRGB(t,e){var r=RGBtoHSV(255*t[0],255*t[1],255*t[2]);return r[2]+=e,r[2]>1?r[2]=1:r[2]<0&&(r[2]=0),HSVtoRGB(r[0],r[1],r[2])}function addHueToRGB(t,e){var r=RGBtoHSV(255*t[0],255*t[1],255*t[2]);return r[0]+=e/360,r[0]>1?r[0]-=1:r[0]<0&&(r[0]+=1),HSVtoRGB(r[0],r[1],r[2])}var rgbToHex=function(){var t,e,r=[];for(t=0;t<256;t+=1)e=t.toString(16),r[t]=1===e.length?"0"+e:e;return function(t,e,i){return t<0&&(t=0),e<0&&(e=0),i<0&&(i=0),"#"+r[t]+r[e]+r[i]}}(),setSubframeEnabled=function(t){subframeEnabled=!!t},getSubframeEnabled=function(){return subframeEnabled},setExpressionsPlugin=function(t){expressionsPlugin=t},getExpressionsPlugin=function(){return expressionsPlugin},setExpressionInterfaces=function(t){expressionsInterfaces=t},getExpressionInterfaces=function(){return expressionsInterfaces},setDefaultCurveSegments=function(t){defaultCurveSegments=t},getDefaultCurveSegments=function(){return defaultCurveSegments},setIdPrefix=function(t){idPrefix$1=t},getIdPrefix=function(){return idPrefix$1};function createNS(t){return document.createElementNS(svgNS,t)}function _typeof$5(t){return(_typeof$5="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var dataManager=function(){var t,e,r=1,i=[],s={onmessage:function(){},postMessage:function(e){t({data:e})}},a={postMessage:function(t){s.onmessage({data:t})}};function n(){e||((e=function(e){if(window.Worker&&window.Blob&&getWebWorker()){var r=new Blob(["var _workerSelf = self; self.onmessage = ",e.toString()],{type:"text/javascript"}),i=URL.createObjectURL(r);return new Worker(i)}return t=e,s}((function(t){if(a.dataManager||(a.dataManager=function(){function t(s,a){var n,o,h,l,p,c,m=s.length;for(o=0;o<m;o+=1)if("ks"in(n=s[o])&&!n.completed){if(n.completed=!0,n.hasMask){var u=n.masksProperties;for(l=u.length,h=0;h<l;h+=1)if(u[h].pt.k.i)i(u[h].pt.k);else for(c=u[h].pt.k.length,p=0;p<c;p+=1)u[h].pt.k[p].s&&i(u[h].pt.k[p].s[0]),u[h].pt.k[p].e&&i(u[h].pt.k[p].e[0])}0===n.ty?(n.layers=e(n.refId,a),t(n.layers,a)):4===n.ty?r(n.shapes):5===n.ty&&f(n)}}function e(t,e){var r=function(t,e){for(var r=0,i=e.length;r<i;){if(e[r].id===t)return e[r];r+=1}return null}(t,e);return r?r.layers.__used?JSON.parse(JSON.stringify(r.layers)):(r.layers.__used=!0,r.layers):null}function r(t){var e,s,a;for(e=t.length-1;e>=0;e-=1)if("sh"===t[e].ty)if(t[e].ks.k.i)i(t[e].ks.k);else for(a=t[e].ks.k.length,s=0;s<a;s+=1)t[e].ks.k[s].s&&i(t[e].ks.k[s].s[0]),t[e].ks.k[s].e&&i(t[e].ks.k[s].e[0]);else"gr"===t[e].ty&&r(t[e].it)}function i(t){var e,r=t.i.length;for(e=0;e<r;e+=1)t.i[e][0]+=t.v[e][0],t.i[e][1]+=t.v[e][1],t.o[e][0]+=t.v[e][0],t.o[e][1]+=t.v[e][1]}function s(t,e){var r=e?e.split("."):[100,100,100];return t[0]>r[0]||!(r[0]>t[0])&&(t[1]>r[1]||!(r[1]>t[1])&&(t[2]>r[2]||!(r[2]>t[2])&&null))}var a,n=function(){var t=[4,4,14];function e(t){var e=t.t.d;t.t.d={k:[{s:e,t:0}]}}function r(t){var r,i=t.length;for(r=0;r<i;r+=1)5===t[r].ty&&e(t[r])}return function(e){if(s(t,e.v)&&(r(e.layers),e.assets)){var i,a=e.assets.length;for(i=0;i<a;i+=1)e.assets[i].layers&&r(e.assets[i].layers)}}}(),o=(a=[4,7,99],function(t){if(t.chars&&!s(a,t.v)){var e,i=t.chars.length;for(e=0;e<i;e+=1){var n=t.chars[e];n.data&&n.data.shapes&&(r(n.data.shapes),n.data.ip=0,n.data.op=99999,n.data.st=0,n.data.sr=1,n.data.ks={p:{k:[0,0],a:0},s:{k:[100,100],a:0},a:{k:[0,0],a:0},r:{k:0,a:0},o:{k:100,a:0}},t.chars[e].t||(n.data.shapes.push({ty:"no"}),n.data.shapes[0].it.push({p:{k:[0,0],a:0},s:{k:[100,100],a:0},a:{k:[0,0],a:0},r:{k:0,a:0},o:{k:100,a:0},sk:{k:0,a:0},sa:{k:0,a:0},ty:"tr"})))}}}),h=function(){var t=[5,7,15];function e(t){var e=t.t.p;"number"==typeof e.a&&(e.a={a:0,k:e.a}),"number"==typeof e.p&&(e.p={a:0,k:e.p}),"number"==typeof e.r&&(e.r={a:0,k:e.r})}function r(t){var r,i=t.length;for(r=0;r<i;r+=1)5===t[r].ty&&e(t[r])}return function(e){if(s(t,e.v)&&(r(e.layers),e.assets)){var i,a=e.assets.length;for(i=0;i<a;i+=1)e.assets[i].layers&&r(e.assets[i].layers)}}}(),l=function(){var t=[4,1,9];function e(t){var r,i,s,a=t.length;for(r=0;r<a;r+=1)if("gr"===t[r].ty)e(t[r].it);else if("fl"===t[r].ty||"st"===t[r].ty)if(t[r].c.k&&t[r].c.k[0].i)for(s=t[r].c.k.length,i=0;i<s;i+=1)t[r].c.k[i].s&&(t[r].c.k[i].s[0]/=255,t[r].c.k[i].s[1]/=255,t[r].c.k[i].s[2]/=255,t[r].c.k[i].s[3]/=255),t[r].c.k[i].e&&(t[r].c.k[i].e[0]/=255,t[r].c.k[i].e[1]/=255,t[r].c.k[i].e[2]/=255,t[r].c.k[i].e[3]/=255);else t[r].c.k[0]/=255,t[r].c.k[1]/=255,t[r].c.k[2]/=255,t[r].c.k[3]/=255}function r(t){var r,i=t.length;for(r=0;r<i;r+=1)4===t[r].ty&&e(t[r].shapes)}return function(e){if(s(t,e.v)&&(r(e.layers),e.assets)){var i,a=e.assets.length;for(i=0;i<a;i+=1)e.assets[i].layers&&r(e.assets[i].layers)}}}(),p=function(){var t=[4,4,18];function e(t){var r,i,s;for(r=t.length-1;r>=0;r-=1)if("sh"===t[r].ty)if(t[r].ks.k.i)t[r].ks.k.c=t[r].closed;else for(s=t[r].ks.k.length,i=0;i<s;i+=1)t[r].ks.k[i].s&&(t[r].ks.k[i].s[0].c=t[r].closed),t[r].ks.k[i].e&&(t[r].ks.k[i].e[0].c=t[r].closed);else"gr"===t[r].ty&&e(t[r].it)}function r(t){var r,i,s,a,n,o,h=t.length;for(i=0;i<h;i+=1){if((r=t[i]).hasMask){var l=r.masksProperties;for(a=l.length,s=0;s<a;s+=1)if(l[s].pt.k.i)l[s].pt.k.c=l[s].cl;else for(o=l[s].pt.k.length,n=0;n<o;n+=1)l[s].pt.k[n].s&&(l[s].pt.k[n].s[0].c=l[s].cl),l[s].pt.k[n].e&&(l[s].pt.k[n].e[0].c=l[s].cl)}4===r.ty&&e(r.shapes)}}return function(e){if(s(t,e.v)&&(r(e.layers),e.assets)){var i,a=e.assets.length;for(i=0;i<a;i+=1)e.assets[i].layers&&r(e.assets[i].layers)}}}();function f(t){0===t.t.a.length&&t.t.p}var c={completeData:function(r){r.__complete||(l(r),n(r),o(r),h(r),p(r),t(r.layers,r.assets),function(r,i){if(r){var s=0,a=r.length;for(s=0;s<a;s+=1)1===r[s].t&&(r[s].data.layers=e(r[s].data.refId,i),t(r[s].data.layers,i))}}(r.chars,r.assets),r.__complete=!0)}};return c.checkColors=l,c.checkChars=o,c.checkPathProperties=h,c.checkShapes=p,c.completeLayers=t,c}()),a.assetLoader||(a.assetLoader=function(){function t(t){var e=t.getResponseHeader("content-type");return e&&"json"===t.responseType&&-1!==e.indexOf("json")||t.response&&"object"===_typeof$5(t.response)?t.response:t.response&&"string"==typeof t.response?JSON.parse(t.response):t.responseText?JSON.parse(t.responseText):null}return{load:function(e,r,i,s){var a,n=new XMLHttpRequest;try{n.responseType="json"}catch(t){}n.onreadystatechange=function(){if(4===n.readyState)if(200===n.status)a=t(n),i(a);else try{a=t(n),i(a)}catch(t){s&&s(t)}};try{n.open(["G","E","T"].join(""),e,!0)}catch(t){n.open(["G","E","T"].join(""),r+"/"+e,!0)}n.send()}}}()),"loadAnimation"===t.data.type)a.assetLoader.load(t.data.path,t.data.fullPath,(function(e){a.dataManager.completeData(e),a.postMessage({id:t.data.id,payload:e,status:"success"})}),(function(){a.postMessage({id:t.data.id,status:"error"})}));else if("complete"===t.data.type){var e=t.data.animation;a.dataManager.completeData(e),a.postMessage({id:t.data.id,payload:e,status:"success"})}else"loadData"===t.data.type&&a.assetLoader.load(t.data.path,t.data.fullPath,(function(e){a.postMessage({id:t.data.id,payload:e,status:"success"})}),(function(){a.postMessage({id:t.data.id,status:"error"})}))}))).onmessage=function(t){var e=t.data,r=e.id,s=i[r];i[r]=null,"success"===e.status?s.onComplete(e.payload):s.onError&&s.onError()})}function o(t,e){var s="processId_"+(r+=1);return i[s]={onComplete:t,onError:e},s}return{loadAnimation:function(t,r,i){n();var s=o(r,i);e.postMessage({type:"loadAnimation",path:t,fullPath:window.location.origin+window.location.pathname,id:s})},loadData:function(t,r,i){n();var s=o(r,i);e.postMessage({type:"loadData",path:t,fullPath:window.location.origin+window.location.pathname,id:s})},completeAnimation:function(t,r,i){n();var s=o(r,i);e.postMessage({type:"complete",animation:t,id:s})}}}(),ImagePreloader=function(){var t=function(){var t=createTag("canvas");t.width=1,t.height=1;var e=t.getContext("2d");return e.fillStyle="rgba(0,0,0,0)",e.fillRect(0,0,1,1),t}();function e(){this.loadedAssets+=1,this.loadedAssets===this.totalImages&&this.loadedFootagesCount===this.totalFootages&&this.imagesLoadedCb&&this.imagesLoadedCb(null)}function r(){this.loadedFootagesCount+=1,this.loadedAssets===this.totalImages&&this.loadedFootagesCount===this.totalFootages&&this.imagesLoadedCb&&this.imagesLoadedCb(null)}function i(t,e,r){var i="";if(t.e)i=t.p;else if(e){var s=t.p;-1!==s.indexOf("images/")&&(s=s.split("/")[1]),i=e+s}else i=r,i+=t.u?t.u:"",i+=t.p;return i}function s(t){var e=0,r=setInterval(function(){(t.getBBox().width||e>500)&&(this._imageLoaded(),clearInterval(r)),e+=1}.bind(this),50)}function a(t){var e={assetData:t},r=i(t,this.assetsPath,this.path);return dataManager.loadData(r,function(t){e.img=t,this._footageLoaded()}.bind(this),function(){e.img={},this._footageLoaded()}.bind(this)),e}function n(){this._imageLoaded=e.bind(this),this._footageLoaded=r.bind(this),this.testImageLoaded=s.bind(this),this.createFootageData=a.bind(this),this.assetsPath="",this.path="",this.totalImages=0,this.totalFootages=0,this.loadedAssets=0,this.loadedFootagesCount=0,this.imagesLoadedCb=null,this.images=[]}return n.prototype={loadAssets:function(t,e){this.imagesLoadedCb=e;var r,i=t.length;for(r=0;r<i;r+=1)t[r].layers||(t[r].t&&"seq"!==t[r].t?3===t[r].t&&(this.totalFootages+=1,this.images.push(this.createFootageData(t[r]))):(this.totalImages+=1,this.images.push(this._createImageData(t[r]))))},setAssetsPath:function(t){this.assetsPath=t||""},setPath:function(t){this.path=t||""},loadedImages:function(){return this.totalImages===this.loadedAssets},loadedFootages:function(){return this.totalFootages===this.loadedFootagesCount},destroy:function(){this.imagesLoadedCb=null,this.images.length=0},getAsset:function(t){for(var e=0,r=this.images.length;e<r;){if(this.images[e].assetData===t)return this.images[e].img;e+=1}return null},createImgData:function(e){var r=i(e,this.assetsPath,this.path),s=createTag("img");s.crossOrigin="anonymous",s.addEventListener("load",this._imageLoaded,!1),s.addEventListener("error",function(){a.img=t,this._imageLoaded()}.bind(this),!1),s.src=r;var a={img:s,assetData:e};return a},createImageData:function(e){var r=i(e,this.assetsPath,this.path),s=createNS("image");isSafari?this.testImageLoaded(s):s.addEventListener("load",this._imageLoaded,!1),s.addEventListener("error",function(){a.img=t,this._imageLoaded()}.bind(this),!1),s.setAttributeNS("http://www.w3.org/1999/xlink","href",r),this._elementHelper.append?this._elementHelper.append(s):this._elementHelper.appendChild(s);var a={img:s,assetData:e};return a},imageLoaded:e,footageLoaded:r,setCacheType:function(t,e){"svg"===t?(this._elementHelper=e,this._createImageData=this.createImageData.bind(this)):this._createImageData=this.createImgData.bind(this)}},n}();function BaseEvent(){}BaseEvent.prototype={triggerEvent:function(t,e){if(this._cbs[t])for(var r=this._cbs[t],i=0;i<r.length;i+=1)r[i](e)},addEventListener:function(t,e){return this._cbs[t]||(this._cbs[t]=[]),this._cbs[t].push(e),function(){this.removeEventListener(t,e)}.bind(this)},removeEventListener:function(t,e){if(e){if(this._cbs[t]){for(var r=0,i=this._cbs[t].length;r<i;)this._cbs[t][r]===e&&(this._cbs[t].splice(r,1),r-=1,i-=1),r+=1;this._cbs[t].length||(this._cbs[t]=null)}}else this._cbs[t]=null}};var markerParser=function(){function t(t){for(var e,r=t.split("\r\n"),i={},s=0,a=0;a<r.length;a+=1)2===(e=r[a].split(":")).length&&(i[e[0]]=e[1].trim(),s+=1);if(0===s)throw new Error;return i}return function(e){for(var r=[],i=0;i<e.length;i+=1){var s=e[i],a={time:s.tm,duration:s.dr};try{a.payload=JSON.parse(e[i].cm)}catch(r){try{a.payload=t(e[i].cm)}catch(t){a.payload={name:e[i].cm}}}r.push(a)}return r}}(),ProjectInterface=function(){function t(t){this.compositions.push(t)}return function(){function e(t){for(var e=0,r=this.compositions.length;e<r;){if(this.compositions[e].data&&this.compositions[e].data.nm===t)return this.compositions[e].prepareFrame&&this.compositions[e].data.xt&&this.compositions[e].prepareFrame(this.currentFrame),this.compositions[e].compInterface;e+=1}return null}return e.compositions=[],e.currentFrame=0,e.registerComposition=t,e}}(),renderers={},registerRenderer=function(t,e){renderers[t]=e};function getRenderer(t){return renderers[t]}function getRegisteredRenderer(){if(renderers.canvas)return"canvas";for(var t in renderers)if(renderers[t])return t;return""}function _typeof$4(t){return(_typeof$4="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var AnimationItem=function(){this._cbs=[],this.name="",this.path="",this.isLoaded=!1,this.currentFrame=0,this.currentRawFrame=0,this.firstFrame=0,this.totalFrames=0,this.frameRate=0,this.frameMult=0,this.playSpeed=1,this.playDirection=1,this.playCount=0,this.animationData={},this.assets=[],this.isPaused=!0,this.autoplay=!1,this.loop=!0,this.renderer=null,this.animationID=createElementID(),this.assetsPath="",this.timeCompleted=0,this.segmentPos=0,this.isSubframeEnabled=getSubframeEnabled(),this.segments=[],this._idle=!0,this._completedLoop=!1,this.projectInterface=ProjectInterface(),this.imagePreloader=new ImagePreloader,this.audioController=audioControllerFactory(),this.markers=[],this.configAnimation=this.configAnimation.bind(this),this.onSetupError=this.onSetupError.bind(this),this.onSegmentComplete=this.onSegmentComplete.bind(this),this.drawnFrameEvent=new BMEnterFrameEvent("drawnFrame",0,0,0),this.expressionsPlugin=getExpressionsPlugin()};extendPrototype([BaseEvent],AnimationItem),AnimationItem.prototype.setParams=function(t){(t.wrapper||t.container)&&(this.wrapper=t.wrapper||t.container);var e="svg";t.animType?e=t.animType:t.renderer&&(e=t.renderer);var r=getRenderer(e);this.renderer=new r(this,t.rendererSettings),this.imagePreloader.setCacheType(e,this.renderer.globalData.defs),this.renderer.setProjectInterface(this.projectInterface),this.animType=e,""===t.loop||null===t.loop||void 0===t.loop||!0===t.loop?this.loop=!0:!1===t.loop?this.loop=!1:this.loop=parseInt(t.loop,10),this.autoplay=!("autoplay"in t)||t.autoplay,this.name=t.name?t.name:"",this.autoloadSegments=!Object.prototype.hasOwnProperty.call(t,"autoloadSegments")||t.autoloadSegments,this.assetsPath=t.assetsPath,this.initialSegment=t.initialSegment,t.audioFactory&&this.audioController.setAudioFactory(t.audioFactory),t.animationData?this.setupAnimation(t.animationData):t.path&&(-1!==t.path.lastIndexOf("\\")?this.path=t.path.substr(0,t.path.lastIndexOf("\\")+1):this.path=t.path.substr(0,t.path.lastIndexOf("/")+1),this.fileName=t.path.substr(t.path.lastIndexOf("/")+1),this.fileName=this.fileName.substr(0,this.fileName.lastIndexOf(".json")),dataManager.loadAnimation(t.path,this.configAnimation,this.onSetupError))},AnimationItem.prototype.onSetupError=function(){this.trigger("data_failed")},AnimationItem.prototype.setupAnimation=function(t){dataManager.completeAnimation(t,this.configAnimation)},AnimationItem.prototype.setData=function(t,e){e&&"object"!==_typeof$4(e)&&(e=JSON.parse(e));var r={wrapper:t,animationData:e},i=t.attributes;r.path=i.getNamedItem("data-animation-path")?i.getNamedItem("data-animation-path").value:i.getNamedItem("data-bm-path")?i.getNamedItem("data-bm-path").value:i.getNamedItem("bm-path")?i.getNamedItem("bm-path").value:"",r.animType=i.getNamedItem("data-anim-type")?i.getNamedItem("data-anim-type").value:i.getNamedItem("data-bm-type")?i.getNamedItem("data-bm-type").value:i.getNamedItem("bm-type")?i.getNamedItem("bm-type").value:i.getNamedItem("data-bm-renderer")?i.getNamedItem("data-bm-renderer").value:i.getNamedItem("bm-renderer")?i.getNamedItem("bm-renderer").value:getRegisteredRenderer()||"canvas";var s=i.getNamedItem("data-anim-loop")?i.getNamedItem("data-anim-loop").value:i.getNamedItem("data-bm-loop")?i.getNamedItem("data-bm-loop").value:i.getNamedItem("bm-loop")?i.getNamedItem("bm-loop").value:"";"false"===s?r.loop=!1:"true"===s?r.loop=!0:""!==s&&(r.loop=parseInt(s,10));var a=i.getNamedItem("data-anim-autoplay")?i.getNamedItem("data-anim-autoplay").value:i.getNamedItem("data-bm-autoplay")?i.getNamedItem("data-bm-autoplay").value:!i.getNamedItem("bm-autoplay")||i.getNamedItem("bm-autoplay").value;r.autoplay="false"!==a,r.name=i.getNamedItem("data-name")?i.getNamedItem("data-name").value:i.getNamedItem("data-bm-name")?i.getNamedItem("data-bm-name").value:i.getNamedItem("bm-name")?i.getNamedItem("bm-name").value:"","false"===(i.getNamedItem("data-anim-prerender")?i.getNamedItem("data-anim-prerender").value:i.getNamedItem("data-bm-prerender")?i.getNamedItem("data-bm-prerender").value:i.getNamedItem("bm-prerender")?i.getNamedItem("bm-prerender").value:"")&&(r.prerender=!1),r.path?this.setParams(r):this.trigger("destroy")},AnimationItem.prototype.includeLayers=function(t){t.op>this.animationData.op&&(this.animationData.op=t.op,this.totalFrames=Math.floor(t.op-this.animationData.ip));var e,r,i=this.animationData.layers,s=i.length,a=t.layers,n=a.length;for(r=0;r<n;r+=1)for(e=0;e<s;){if(i[e].id===a[r].id){i[e]=a[r];break}e+=1}if((t.chars||t.fonts)&&(this.renderer.globalData.fontManager.addChars(t.chars),this.renderer.globalData.fontManager.addFonts(t.fonts,this.renderer.globalData.defs)),t.assets)for(s=t.assets.length,e=0;e<s;e+=1)this.animationData.assets.push(t.assets[e]);this.animationData.__complete=!1,dataManager.completeAnimation(this.animationData,this.onSegmentComplete)},AnimationItem.prototype.onSegmentComplete=function(t){this.animationData=t;var e=getExpressionsPlugin();e&&e.initExpressions(this),this.loadNextSegment()},AnimationItem.prototype.loadNextSegment=function(){var t=this.animationData.segments;if(!t||0===t.length||!this.autoloadSegments)return this.trigger("data_ready"),void(this.timeCompleted=this.totalFrames);var e=t.shift();this.timeCompleted=e.time*this.frameRate;var r=this.path+this.fileName+"_"+this.segmentPos+".json";this.segmentPos+=1,dataManager.loadData(r,this.includeLayers.bind(this),function(){this.trigger("data_failed")}.bind(this))},AnimationItem.prototype.loadSegments=function(){this.animationData.segments||(this.timeCompleted=this.totalFrames),this.loadNextSegment()},AnimationItem.prototype.imagesLoaded=function(){this.trigger("loaded_images"),this.checkLoaded()},AnimationItem.prototype.preloadImages=function(){this.imagePreloader.setAssetsPath(this.assetsPath),this.imagePreloader.setPath(this.path),this.imagePreloader.loadAssets(this.animationData.assets,this.imagesLoaded.bind(this))},AnimationItem.prototype.configAnimation=function(t){if(this.renderer)try{this.animationData=t,this.initialSegment?(this.totalFrames=Math.floor(this.initialSegment[1]-this.initialSegment[0]),this.firstFrame=Math.round(this.initialSegment[0])):(this.totalFrames=Math.floor(this.animationData.op-this.animationData.ip),this.firstFrame=Math.round(this.animationData.ip)),this.renderer.configAnimation(t),t.assets||(t.assets=[]),this.assets=this.animationData.assets,this.frameRate=this.animationData.fr,this.frameMult=this.animationData.fr/1e3,this.renderer.searchExtraCompositions(t.assets),this.markers=markerParser(t.markers||[]),this.trigger("config_ready"),this.preloadImages(),this.loadSegments(),this.updaFrameModifier(),this.waitForFontsLoaded(),this.isPaused&&this.audioController.pause()}catch(t){this.triggerConfigError(t)}},AnimationItem.prototype.waitForFontsLoaded=function(){this.renderer&&(this.renderer.globalData.fontManager.isLoaded?this.checkLoaded():setTimeout(this.waitForFontsLoaded.bind(this),20))},AnimationItem.prototype.checkLoaded=function(){if(!this.isLoaded&&this.renderer.globalData.fontManager.isLoaded&&(this.imagePreloader.loadedImages()||"canvas"!==this.renderer.rendererType)&&this.imagePreloader.loadedFootages()){this.isLoaded=!0;var t=getExpressionsPlugin();t&&t.initExpressions(this),this.renderer.initItems(),setTimeout(function(){this.trigger("DOMLoaded")}.bind(this),0),this.gotoFrame(),this.autoplay&&this.play()}},AnimationItem.prototype.resize=function(t,e){var r="number"==typeof t?t:void 0,i="number"==typeof e?e:void 0;this.renderer.updateContainerSize(r,i)},AnimationItem.prototype.setSubframe=function(t){this.isSubframeEnabled=!!t},AnimationItem.prototype.gotoFrame=function(){this.currentFrame=this.isSubframeEnabled?this.currentRawFrame:~~this.currentRawFrame,this.timeCompleted!==this.totalFrames&&this.currentFrame>this.timeCompleted&&(this.currentFrame=this.timeCompleted),this.trigger("enterFrame"),this.renderFrame(),this.trigger("drawnFrame")},AnimationItem.prototype.renderFrame=function(){if(!1!==this.isLoaded&&this.renderer)try{this.expressionsPlugin&&this.expressionsPlugin.resetFrame(),this.renderer.renderFrame(this.currentFrame+this.firstFrame)}catch(t){this.triggerRenderFrameError(t)}},AnimationItem.prototype.play=function(t){t&&this.name!==t||!0===this.isPaused&&(this.isPaused=!1,this.trigger("_play"),this.audioController.resume(),this._idle&&(this._idle=!1,this.trigger("_active")))},AnimationItem.prototype.pause=function(t){t&&this.name!==t||!1===this.isPaused&&(this.isPaused=!0,this.trigger("_pause"),this._idle=!0,this.trigger("_idle"),this.audioController.pause())},AnimationItem.prototype.togglePause=function(t){t&&this.name!==t||(!0===this.isPaused?this.play():this.pause())},AnimationItem.prototype.stop=function(t){t&&this.name!==t||(this.pause(),this.playCount=0,this._completedLoop=!1,this.setCurrentRawFrameValue(0))},AnimationItem.prototype.getMarkerData=function(t){for(var e,r=0;r<this.markers.length;r+=1)if((e=this.markers[r]).payload&&e.payload.name===t)return e;return null},AnimationItem.prototype.goToAndStop=function(t,e,r){if(!r||this.name===r){var i=Number(t);if(isNaN(i)){var s=this.getMarkerData(t);s&&this.goToAndStop(s.time,!0)}else e?this.setCurrentRawFrameValue(t):this.setCurrentRawFrameValue(t*this.frameModifier);this.pause()}},AnimationItem.prototype.goToAndPlay=function(t,e,r){if(!r||this.name===r){var i=Number(t);if(isNaN(i)){var s=this.getMarkerData(t);s&&(s.duration?this.playSegments([s.time,s.time+s.duration],!0):this.goToAndStop(s.time,!0))}else this.goToAndStop(i,e,r);this.play()}},AnimationItem.prototype.advanceTime=function(t){if(!0!==this.isPaused&&!1!==this.isLoaded){var e=this.currentRawFrame+t*this.frameModifier,r=!1;e>=this.totalFrames-1&&this.frameModifier>0?this.loop&&this.playCount!==this.loop?e>=this.totalFrames?(this.playCount+=1,this.checkSegments(e%this.totalFrames)||(this.setCurrentRawFrameValue(e%this.totalFrames),this._completedLoop=!0,this.trigger("loopComplete"))):this.setCurrentRawFrameValue(e):this.checkSegments(e>this.totalFrames?e%this.totalFrames:0)||(r=!0,e=this.totalFrames-1):e<0?this.checkSegments(e%this.totalFrames)||(!this.loop||this.playCount--<=0&&!0!==this.loop?(r=!0,e=0):(this.setCurrentRawFrameValue(this.totalFrames+e%this.totalFrames),this._completedLoop?this.trigger("loopComplete"):this._completedLoop=!0)):this.setCurrentRawFrameValue(e),r&&(this.setCurrentRawFrameValue(e),this.pause(),this.trigger("complete"))}},AnimationItem.prototype.adjustSegment=function(t,e){this.playCount=0,t[1]<t[0]?(this.frameModifier>0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(-1)),this.totalFrames=t[0]-t[1],this.timeCompleted=this.totalFrames,this.firstFrame=t[1],this.setCurrentRawFrameValue(this.totalFrames-.001-e)):t[1]>t[0]&&(this.frameModifier<0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(1)),this.totalFrames=t[1]-t[0],this.timeCompleted=this.totalFrames,this.firstFrame=t[0],this.setCurrentRawFrameValue(.001+e)),this.trigger("segmentStart")},AnimationItem.prototype.setSegment=function(t,e){var r=-1;this.isPaused&&(this.currentRawFrame+this.firstFrame<t?r=t:this.currentRawFrame+this.firstFrame>e&&(r=e-t)),this.firstFrame=t,this.totalFrames=e-t,this.timeCompleted=this.totalFrames,-1!==r&&this.goToAndStop(r,!0)},AnimationItem.prototype.playSegments=function(t,e){if(e&&(this.segments.length=0),"object"===_typeof$4(t[0])){var r,i=t.length;for(r=0;r<i;r+=1)this.segments.push(t[r])}else this.segments.push(t);this.segments.length&&e&&this.adjustSegment(this.segments.shift(),0),this.isPaused&&this.play()},AnimationItem.prototype.resetSegments=function(t){this.segments.length=0,this.segments.push([this.animationData.ip,this.animationData.op]),t&&this.checkSegments(0)},AnimationItem.prototype.checkSegments=function(t){return!!this.segments.length&&(this.adjustSegment(this.segments.shift(),t),!0)},AnimationItem.prototype.destroy=function(t){t&&this.name!==t||!this.renderer||(this.renderer.destroy(),this.imagePreloader.destroy(),this.trigger("destroy"),this._cbs=null,this.onEnterFrame=null,this.onLoopComplete=null,this.onComplete=null,this.onSegmentStart=null,this.onDestroy=null,this.renderer=null,this.expressionsPlugin=null,this.imagePreloader=null,this.projectInterface=null)},AnimationItem.prototype.setCurrentRawFrameValue=function(t){this.currentRawFrame=t,this.gotoFrame()},AnimationItem.prototype.setSpeed=function(t){this.playSpeed=t,this.updaFrameModifier()},AnimationItem.prototype.setDirection=function(t){this.playDirection=t<0?-1:1,this.updaFrameModifier()},AnimationItem.prototype.setLoop=function(t){this.loop=t},AnimationItem.prototype.setVolume=function(t,e){e&&this.name!==e||this.audioController.setVolume(t)},AnimationItem.prototype.getVolume=function(){return this.audioController.getVolume()},AnimationItem.prototype.mute=function(t){t&&this.name!==t||this.audioController.mute()},AnimationItem.prototype.unmute=function(t){t&&this.name!==t||this.audioController.unmute()},AnimationItem.prototype.updaFrameModifier=function(){this.frameModifier=this.frameMult*this.playSpeed*this.playDirection,this.audioController.setRate(this.playSpeed*this.playDirection)},AnimationItem.prototype.getPath=function(){return this.path},AnimationItem.prototype.getAssetsPath=function(t){var e="";if(t.e)e=t.p;else if(this.assetsPath){var r=t.p;-1!==r.indexOf("images/")&&(r=r.split("/")[1]),e=this.assetsPath+r}else e=this.path,e+=t.u?t.u:"",e+=t.p;return e},AnimationItem.prototype.getAssetData=function(t){for(var e=0,r=this.assets.length;e<r;){if(t===this.assets[e].id)return this.assets[e];e+=1}return null},AnimationItem.prototype.hide=function(){this.renderer.hide()},AnimationItem.prototype.show=function(){this.renderer.show()},AnimationItem.prototype.getDuration=function(t){return t?this.totalFrames:this.totalFrames/this.frameRate},AnimationItem.prototype.updateDocumentData=function(t,e,r){try{this.renderer.getElementByPath(t).updateDocumentData(e,r)}catch(t){}},AnimationItem.prototype.trigger=function(t){if(this._cbs&&this._cbs[t])switch(t){case"enterFrame":this.triggerEvent(t,new BMEnterFrameEvent(t,this.currentFrame,this.totalFrames,this.frameModifier));break;case"drawnFrame":this.drawnFrameEvent.currentTime=this.currentFrame,this.drawnFrameEvent.totalTime=this.totalFrames,this.drawnFrameEvent.direction=this.frameModifier,this.triggerEvent(t,this.drawnFrameEvent);break;case"loopComplete":this.triggerEvent(t,new BMCompleteLoopEvent(t,this.loop,this.playCount,this.frameMult));break;case"complete":this.triggerEvent(t,new BMCompleteEvent(t,this.frameMult));break;case"segmentStart":this.triggerEvent(t,new BMSegmentStartEvent(t,this.firstFrame,this.totalFrames));break;case"destroy":this.triggerEvent(t,new BMDestroyEvent(t,this));break;default:this.triggerEvent(t)}"enterFrame"===t&&this.onEnterFrame&&this.onEnterFrame.call(this,new BMEnterFrameEvent(t,this.currentFrame,this.totalFrames,this.frameMult)),"loopComplete"===t&&this.onLoopComplete&&this.onLoopComplete.call(this,new BMCompleteLoopEvent(t,this.loop,this.playCount,this.frameMult)),"complete"===t&&this.onComplete&&this.onComplete.call(this,new BMCompleteEvent(t,this.frameMult)),"segmentStart"===t&&this.onSegmentStart&&this.onSegmentStart.call(this,new BMSegmentStartEvent(t,this.firstFrame,this.totalFrames)),"destroy"===t&&this.onDestroy&&this.onDestroy.call(this,new BMDestroyEvent(t,this))},AnimationItem.prototype.triggerRenderFrameError=function(t){var e=new BMRenderFrameErrorEvent(t,this.currentFrame);this.triggerEvent("error",e),this.onError&&this.onError.call(this,e)},AnimationItem.prototype.triggerConfigError=function(t){var e=new BMConfigErrorEvent(t,this.currentFrame);this.triggerEvent("error",e),this.onError&&this.onError.call(this,e)};var animationManager=function(){var t={},e=[],r=0,i=0,s=0,a=!0,n=!1;function o(t){for(var r=0,s=t.target;r<i;)e[r].animation===s&&(e.splice(r,1),r-=1,i-=1,s.isPaused||p()),r+=1}function h(t,r){if(!t)return null;for(var s=0;s<i;){if(e[s].elem===t&&null!==e[s].elem)return e[s].animation;s+=1}var a=new AnimationItem;return f(a,t),a.setData(t,r),a}function l(){s+=1,u()}function p(){s-=1}function f(t,r){t.addEventListener("destroy",o),t.addEventListener("_active",l),t.addEventListener("_idle",p),e.push({elem:r,animation:t}),i+=1}function c(t){var o,h=t-r;for(o=0;o<i;o+=1)e[o].animation.advanceTime(h);r=t,s&&!n?window.requestAnimationFrame(c):a=!0}function m(t){r=t,window.requestAnimationFrame(c)}function u(){!n&&s&&a&&(window.requestAnimationFrame(m),a=!1)}return t.registerAnimation=h,t.loadAnimation=function(t){var e=new AnimationItem;return f(e,null),e.setParams(t),e},t.setSpeed=function(t,r){var s;for(s=0;s<i;s+=1)e[s].animation.setSpeed(t,r)},t.setDirection=function(t,r){var s;for(s=0;s<i;s+=1)e[s].animation.setDirection(t,r)},t.play=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.play(t)},t.pause=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.pause(t)},t.stop=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.stop(t)},t.togglePause=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.togglePause(t)},t.searchAnimations=function(t,e,r){var i,s=[].concat([].slice.call(document.getElementsByClassName("lottie")),[].slice.call(document.getElementsByClassName("bodymovin"))),a=s.length;for(i=0;i<a;i+=1)r&&s[i].setAttribute("data-bm-type",r),h(s[i],t);if(e&&0===a){r||(r="svg");var n=document.getElementsByTagName("body")[0];n.innerText="";var o=createTag("div");o.style.width="100%",o.style.height="100%",o.setAttribute("data-bm-type",r),n.appendChild(o),h(o,t)}},t.resize=function(){var t;for(t=0;t<i;t+=1)e[t].animation.resize()},t.goToAndStop=function(t,r,s){var a;for(a=0;a<i;a+=1)e[a].animation.goToAndStop(t,r,s)},t.destroy=function(t){var r;for(r=i-1;r>=0;r-=1)e[r].animation.destroy(t)},t.freeze=function(){n=!0},t.unfreeze=function(){n=!1,u()},t.setVolume=function(t,r){var s;for(s=0;s<i;s+=1)e[s].animation.setVolume(t,r)},t.mute=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.mute(t)},t.unmute=function(t){var r;for(r=0;r<i;r+=1)e[r].animation.unmute(t)},t.getRegisteredAnimations=function(){var t,r=e.length,i=[];for(t=0;t<r;t+=1)i.push(e[t].animation);return i},t}(),BezierFactory=function(){var t={getBezierEasing:function(t,r,i,s,a){var n=a||("bez_"+t+"_"+r+"_"+i+"_"+s).replace(/\./g,"p");if(e[n])return e[n];var o=new l([t,r,i,s]);return e[n]=o,o}},e={};var r=.1,i="function"==typeof Float32Array;function s(t,e){return 1-3*e+3*t}function a(t,e){return 3*e-6*t}function n(t){return 3*t}function o(t,e,r){return((s(e,r)*t+a(e,r))*t+n(e))*t}function h(t,e,r){return 3*s(e,r)*t*t+2*a(e,r)*t+n(e)}function l(t){this._p=t,this._mSampleValues=i?new Float32Array(11):new Array(11),this._precomputed=!1,this.get=this.get.bind(this)}return l.prototype={get:function(t){var e=this._p[0],r=this._p[1],i=this._p[2],s=this._p[3];return this._precomputed||this._precompute(),e===r&&i===s?t:0===t?0:1===t?1:o(this._getTForX(t),r,s)},_precompute:function(){var t=this._p[0],e=this._p[1],r=this._p[2],i=this._p[3];this._precomputed=!0,(t!==e||r!==i)&&this._calcSampleValues()},_calcSampleValues:function(){for(var t=this._p[0],e=this._p[2],i=0;i<11;++i)this._mSampleValues[i]=o(i*r,t,e)},_getTForX:function(t){for(var e=this._p[0],i=this._p[2],s=this._mSampleValues,a=0,n=1;10!==n&&s[n]<=t;++n)a+=r;var l=a+(t-s[--n])/(s[n+1]-s[n])*r,p=h(l,e,i);return p>=.001?function(t,e,r,i){for(var s=0;s<4;++s){var a=h(e,r,i);if(0===a)return e;e-=(o(e,r,i)-t)/a}return e}(t,l,e,i):0===p?l:function(t,e,r,i,s){var a,n,h=0;do{(a=o(n=e+(r-e)/2,i,s)-t)>0?r=n:e=n}while(Math.abs(a)>1e-7&&++h<10);return n}(t,a,a+r,e,i)}},t}(),pooling={double:function(t){return t.concat(createSizedArray(t.length))}},poolFactory=function(t,e,r){var i=0,s=t,a=createSizedArray(s);return{newElement:function(){return i?a[i-=1]:e()},release:function(t){i===s&&(a=pooling.double(a),s*=2),r&&r(t),a[i]=t,i+=1}}},bezierLengthPool=poolFactory(8,(function(){return{addedLength:0,percents:createTypedArray("float32",getDefaultCurveSegments()),lengths:createTypedArray("float32",getDefaultCurveSegments())}})),segmentsLengthPool=poolFactory(8,(function(){return{lengths:[],totalLength:0}}),(function(t){var e,r=t.lengths.length;for(e=0;e<r;e+=1)bezierLengthPool.release(t.lengths[e]);t.lengths.length=0}));function bezFunction(){var t=Math;function e(t,e,r,i,s,a){var n=t*i+e*s+r*a-s*i-a*t-r*e;return n>-.001&&n<.001}var r=function(t,e,r,i){var s,a,n,o,h,l,p=getDefaultCurveSegments(),f=0,c=[],m=[],u=bezierLengthPool.newElement();for(n=r.length,s=0;s<p;s+=1){for(h=s/(p-1),l=0,a=0;a<n;a+=1)o=bmPow(1-h,3)*t[a]+3*bmPow(1-h,2)*h*r[a]+3*(1-h)*bmPow(h,2)*i[a]+bmPow(h,3)*e[a],c[a]=o,null!==m[a]&&(l+=bmPow(c[a]-m[a],2)),m[a]=c[a];l&&(f+=l=bmSqrt(l)),u.percents[s]=h,u.lengths[s]=f}return u.addedLength=f,u};function i(t){this.segmentLength=0,this.points=new Array(t)}function s(t,e){this.partialLength=t,this.point=e}var a,n=(a={},function(t,r,n,o){var h=(t[0]+"_"+t[1]+"_"+r[0]+"_"+r[1]+"_"+n[0]+"_"+n[1]+"_"+o[0]+"_"+o[1]).replace(/\./g,"p");if(!a[h]){var l,p,f,c,m,u,d,y=getDefaultCurveSegments(),g=0,v=null;2===t.length&&(t[0]!==r[0]||t[1]!==r[1])&&e(t[0],t[1],r[0],r[1],t[0]+n[0],t[1]+n[1])&&e(t[0],t[1],r[0],r[1],r[0]+o[0],r[1]+o[1])&&(y=2);var b=new i(y);for(f=n.length,l=0;l<y;l+=1){for(d=createSizedArray(f),m=l/(y-1),u=0,p=0;p<f;p+=1)c=bmPow(1-m,3)*t[p]+3*bmPow(1-m,2)*m*(t[p]+n[p])+3*(1-m)*bmPow(m,2)*(r[p]+o[p])+bmPow(m,3)*r[p],d[p]=c,null!==v&&(u+=bmPow(d[p]-v[p],2));g+=u=bmSqrt(u),b.points[l]=new s(u,d),v=d}b.segmentLength=g,a[h]=b}return a[h]});function o(t,e){var r=e.percents,i=e.lengths,s=r.length,a=bmFloor((s-1)*t),n=t*e.addedLength,o=0;if(a===s-1||0===a||n===i[a])return r[a];for(var h=i[a]>n?-1:1,l=!0;l;)if(i[a]<=n&&i[a+1]>n?(o=(n-i[a])/(i[a+1]-i[a]),l=!1):a+=h,a<0||a>=s-1){if(a===s-1)return r[a];l=!1}return r[a]+(r[a+1]-r[a])*o}var h=createTypedArray("float32",8);return{getSegmentsLength:function(t){var e,i=segmentsLengthPool.newElement(),s=t.c,a=t.v,n=t.o,o=t.i,h=t._length,l=i.lengths,p=0;for(e=0;e<h-1;e+=1)l[e]=r(a[e],a[e+1],n[e],o[e+1]),p+=l[e].addedLength;return s&&h&&(l[e]=r(a[e],a[0],n[e],o[0]),p+=l[e].addedLength),i.totalLength=p,i},getNewSegment:function(e,r,i,s,a,n,l){a<0?a=0:a>1&&(a=1);var p,f=o(a,l),c=o(n=n>1?1:n,l),m=e.length,u=1-f,d=1-c,y=u*u*u,g=f*u*u*3,v=f*f*u*3,b=f*f*f,x=u*u*d,P=f*u*d+u*f*d+u*u*c,S=f*f*d+u*f*c+f*u*c,E=f*f*c,C=u*d*d,_=f*d*d+u*c*d+u*d*c,k=f*c*d+u*c*c+f*d*c,A=f*c*c,T=d*d*d,M=c*d*d+d*c*d+d*d*c,D=c*c*d+d*c*c+c*d*c,w=c*c*c;for(p=0;p<m;p+=1)h[4*p]=t.round(1e3*(y*e[p]+g*i[p]+v*s[p]+b*r[p]))/1e3,h[4*p+1]=t.round(1e3*(x*e[p]+P*i[p]+S*s[p]+E*r[p]))/1e3,h[4*p+2]=t.round(1e3*(C*e[p]+_*i[p]+k*s[p]+A*r[p]))/1e3,h[4*p+3]=t.round(1e3*(T*e[p]+M*i[p]+D*s[p]+w*r[p]))/1e3;return h},getPointInSegment:function(e,r,i,s,a,n){var h=o(a,n),l=1-h;return[t.round(1e3*(l*l*l*e[0]+(h*l*l+l*h*l+l*l*h)*i[0]+(h*h*l+l*h*h+h*l*h)*s[0]+h*h*h*r[0]))/1e3,t.round(1e3*(l*l*l*e[1]+(h*l*l+l*h*l+l*l*h)*i[1]+(h*h*l+l*h*h+h*l*h)*s[1]+h*h*h*r[1]))/1e3]},buildBezierData:n,pointOnLine2D:e,pointOnLine3D:function(r,i,s,a,n,o,h,l,p){if(0===s&&0===o&&0===p)return e(r,i,a,n,h,l);var f,c=t.sqrt(t.pow(a-r,2)+t.pow(n-i,2)+t.pow(o-s,2)),m=t.sqrt(t.pow(h-r,2)+t.pow(l-i,2)+t.pow(p-s,2)),u=t.sqrt(t.pow(h-a,2)+t.pow(l-n,2)+t.pow(p-o,2));return(f=c>m?c>u?c-m-u:u-m-c:u>m?u-m-c:m-c-u)>-1e-4&&f<1e-4}}}var bez=bezFunction(),initFrame=initialDefaultFrame,mathAbs=Math.abs;function interpolateValue(t,e){var r,i=this.offsetTime;"multidimensional"===this.propType&&(r=createTypedArray("float32",this.pv.length));for(var s,a,n,o=e.lastIndex,h=o,l=this.keyframes.length-1,p=!0;p;){if(s=this.keyframes[h],a=this.keyframes[h+1],h===l-1&&t>=a.t-i){s.h&&(s=a),o=0;break}if(a.t-i>t){o=h;break}h<l-1?h+=1:(o=0,p=!1)}n=this.keyframesMetadata[h]||{};var f,c,m,u,d,y,g,v=a.t-i,b=s.t-i;if(s.to){n.bezierData||(n.bezierData=bez.buildBezierData(s.s,a.s||s.e,s.to,s.ti));var x=n.bezierData;if(t>=v||t<b){var P=t>=v?x.points.length-1:0;for(c=x.points[P].point.length,f=0;f<c;f+=1)r[f]=x.points[P].point[f]}else{n.__fnct?y=n.__fnct:(y=BezierFactory.getBezierEasing(s.o.x,s.o.y,s.i.x,s.i.y,s.n).get,n.__fnct=y),m=y((t-b)/(v-b));var S,E=x.segmentLength*m,C=e.lastFrame<t&&e._lastKeyframeIndex===h?e._lastAddedLength:0;for(d=e.lastFrame<t&&e._lastKeyframeIndex===h?e._lastPoint:0,p=!0,u=x.points.length;p;){if(C+=x.points[d].partialLength,0===E||0===m||d===x.points.length-1){for(c=x.points[d].point.length,f=0;f<c;f+=1)r[f]=x.points[d].point[f];break}if(E>=C&&E<C+x.points[d+1].partialLength){for(S=(E-C)/x.points[d+1].partialLength,c=x.points[d].point.length,f=0;f<c;f+=1)r[f]=x.points[d].point[f]+(x.points[d+1].point[f]-x.points[d].point[f])*S;break}d<u-1?d+=1:p=!1}e._lastPoint=d,e._lastAddedLength=C-x.points[d].partialLength,e._lastKeyframeIndex=h}}else{var _,k,A,T,M;if(l=s.s.length,g=a.s||s.e,this.sh&&1!==s.h)if(t>=v)r[0]=g[0],r[1]=g[1],r[2]=g[2];else if(t<=b)r[0]=s.s[0],r[1]=s.s[1],r[2]=s.s[2];else{quaternionToEuler(r,slerp(createQuaternion(s.s),createQuaternion(g),(t-b)/(v-b)))}else for(h=0;h<l;h+=1)1!==s.h&&(t>=v?m=1:t<b?m=0:(s.o.x.constructor===Array?(n.__fnct||(n.__fnct=[]),n.__fnct[h]?y=n.__fnct[h]:(_=void 0===s.o.x[h]?s.o.x[0]:s.o.x[h],k=void 0===s.o.y[h]?s.o.y[0]:s.o.y[h],A=void 0===s.i.x[h]?s.i.x[0]:s.i.x[h],T=void 0===s.i.y[h]?s.i.y[0]:s.i.y[h],y=BezierFactory.getBezierEasing(_,k,A,T).get,n.__fnct[h]=y)):n.__fnct?y=n.__fnct:(_=s.o.x,k=s.o.y,A=s.i.x,T=s.i.y,y=BezierFactory.getBezierEasing(_,k,A,T).get,s.keyframeMetadata=y),m=y((t-b)/(v-b)))),g=a.s||s.e,M=1===s.h?s.s[h]:s.s[h]+(g[h]-s.s[h])*m,"multidimensional"===this.propType?r[h]=M:r=M}return e.lastIndex=o,r}function slerp(t,e,r){var i,s,a,n,o,h=[],l=t[0],p=t[1],f=t[2],c=t[3],m=e[0],u=e[1],d=e[2],y=e[3];return(s=l*m+p*u+f*d+c*y)<0&&(s=-s,m=-m,u=-u,d=-d,y=-y),1-s>1e-6?(i=Math.acos(s),a=Math.sin(i),n=Math.sin((1-r)*i)/a,o=Math.sin(r*i)/a):(n=1-r,o=r),h[0]=n*l+o*m,h[1]=n*p+o*u,h[2]=n*f+o*d,h[3]=n*c+o*y,h}function quaternionToEuler(t,e){var r=e[0],i=e[1],s=e[2],a=e[3],n=Math.atan2(2*i*a-2*r*s,1-2*i*i-2*s*s),o=Math.asin(2*r*i+2*s*a),h=Math.atan2(2*r*a-2*i*s,1-2*r*r-2*s*s);t[0]=n/degToRads,t[1]=o/degToRads,t[2]=h/degToRads}function createQuaternion(t){var e=t[0]*degToRads,r=t[1]*degToRads,i=t[2]*degToRads,s=Math.cos(e/2),a=Math.cos(r/2),n=Math.cos(i/2),o=Math.sin(e/2),h=Math.sin(r/2),l=Math.sin(i/2);return[o*h*n+s*a*l,o*a*n+s*h*l,s*h*n-o*a*l,s*a*n-o*h*l]}function getValueAtCurrentTime(){var t=this.comp.renderedFrame-this.offsetTime,e=this.keyframes[0].t-this.offsetTime,r=this.keyframes[this.keyframes.length-1].t-this.offsetTime;if(!(t===this._caching.lastFrame||this._caching.lastFrame!==initFrame&&(this._caching.lastFrame>=r&&t>=r||this._caching.lastFrame<e&&t<e))){this._caching.lastFrame>=t&&(this._caching._lastKeyframeIndex=-1,this._caching.lastIndex=0);var i=this.interpolateValue(t,this._caching);this.pv=i}return this._caching.lastFrame=t,this.pv}function setVValue(t){var e;if("unidimensional"===this.propType)e=t*this.mult,mathAbs(this.v-e)>1e-5&&(this.v=e,this._mdf=!0);else for(var r=0,i=this.v.length;r<i;)e=t[r]*this.mult,mathAbs(this.v[r]-e)>1e-5&&(this.v[r]=e,this._mdf=!0),r+=1}function processEffectsSequence(){if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length){if(this.lock)return void this.setVValue(this.pv);this.lock=!0,this._mdf=this._isFirstFrame;var t,e=this.effectsSequence.length,r=this.kf?this.pv:this.data.k;for(t=0;t<e;t+=1)r=this.effectsSequence[t](r);this.setVValue(r),this._isFirstFrame=!1,this.lock=!1,this.frameId=this.elem.globalData.frameId}}function addEffect(t){this.effectsSequence.push(t),this.container.addDynamicProperty(this)}function ValueProperty(t,e,r,i){this.propType="unidimensional",this.mult=r||1,this.data=e,this.v=r?e.k*r:e.k,this.pv=e.k,this._mdf=!1,this.elem=t,this.container=i,this.comp=t.comp,this.k=!1,this.kf=!1,this.vel=0,this.effectsSequence=[],this._isFirstFrame=!0,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.addEffect=addEffect}function MultiDimensionalProperty(t,e,r,i){this.propType="multidimensional",this.mult=r||1,this.data=e,this._mdf=!1,this.elem=t,this.container=i,this.comp=t.comp,this.k=!1,this.kf=!1,this.frameId=-1;var s,a=e.k.length;for(this.v=createTypedArray("float32",a),this.pv=createTypedArray("float32",a),this.vel=createTypedArray("float32",a),s=0;s<a;s+=1)this.v[s]=e.k[s]*this.mult,this.pv[s]=e.k[s];this._isFirstFrame=!0,this.effectsSequence=[],this.getValue=processEffectsSequence,this.setVValue=setVValue,this.addEffect=addEffect}function KeyframedValueProperty(t,e,r,i){this.propType="unidimensional",this.keyframes=e.k,this.keyframesMetadata=[],this.offsetTime=t.data.st,this.frameId=-1,this._caching={lastFrame:initFrame,lastIndex:0,value:0,_lastKeyframeIndex:-1},this.k=!0,this.kf=!0,this.data=e,this.mult=r||1,this.elem=t,this.container=i,this.comp=t.comp,this.v=initFrame,this.pv=initFrame,this._isFirstFrame=!0,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.interpolateValue=interpolateValue,this.effectsSequence=[getValueAtCurrentTime.bind(this)],this.addEffect=addEffect}function KeyframedMultidimensionalProperty(t,e,r,i){this.propType="multidimensional";var s,a,n,o,h,l=e.k.length;for(s=0;s<l-1;s+=1)e.k[s].to&&e.k[s].s&&e.k[s+1]&&e.k[s+1].s&&(a=e.k[s].s,n=e.k[s+1].s,o=e.k[s].to,h=e.k[s].ti,(2===a.length&&!(a[0]===n[0]&&a[1]===n[1])&&bez.pointOnLine2D(a[0],a[1],n[0],n[1],a[0]+o[0],a[1]+o[1])&&bez.pointOnLine2D(a[0],a[1],n[0],n[1],n[0]+h[0],n[1]+h[1])||3===a.length&&!(a[0]===n[0]&&a[1]===n[1]&&a[2]===n[2])&&bez.pointOnLine3D(a[0],a[1],a[2],n[0],n[1],n[2],a[0]+o[0],a[1]+o[1],a[2]+o[2])&&bez.pointOnLine3D(a[0],a[1],a[2],n[0],n[1],n[2],n[0]+h[0],n[1]+h[1],n[2]+h[2]))&&(e.k[s].to=null,e.k[s].ti=null),a[0]===n[0]&&a[1]===n[1]&&0===o[0]&&0===o[1]&&0===h[0]&&0===h[1]&&(2===a.length||a[2]===n[2]&&0===o[2]&&0===h[2])&&(e.k[s].to=null,e.k[s].ti=null));this.effectsSequence=[getValueAtCurrentTime.bind(this)],this.data=e,this.keyframes=e.k,this.keyframesMetadata=[],this.offsetTime=t.data.st,this.k=!0,this.kf=!0,this._isFirstFrame=!0,this.mult=r||1,this.elem=t,this.container=i,this.comp=t.comp,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.interpolateValue=interpolateValue,this.frameId=-1;var p=e.k[0].s.length;for(this.v=createTypedArray("float32",p),this.pv=createTypedArray("float32",p),s=0;s<p;s+=1)this.v[s]=initFrame,this.pv[s]=initFrame;this._caching={lastFrame:initFrame,lastIndex:0,value:createTypedArray("float32",p)},this.addEffect=addEffect}var PropertyFactory={getProp:function(t,e,r,i,s){var a;if(e.sid&&(e=t.globalData.slotManager.getProp(e)),e.k.length)if("number"==typeof e.k[0])a=new MultiDimensionalProperty(t,e,i,s);else switch(r){case 0:a=new KeyframedValueProperty(t,e,i,s);break;case 1:a=new KeyframedMultidimensionalProperty(t,e,i,s)}else a=new ValueProperty(t,e,i,s);return a.effectsSequence.length&&s.addDynamicProperty(a),a}};function DynamicPropertyContainer(){}DynamicPropertyContainer.prototype={addDynamicProperty:function(t){-1===this.dynamicProperties.indexOf(t)&&(this.dynamicProperties.push(t),this.container.addDynamicProperty(this),this._isAnimated=!0)},iterateDynamicProperties:function(){this._mdf=!1;var t,e=this.dynamicProperties.length;for(t=0;t<e;t+=1)this.dynamicProperties[t].getValue(),this.dynamicProperties[t]._mdf&&(this._mdf=!0)},initDynamicPropertyContainer:function(t){this.container=t,this.dynamicProperties=[],this._mdf=!1,this._isAnimated=!1}};var pointPool=poolFactory(8,(function(){return createTypedArray("float32",2)}));function ShapePath(){this.c=!1,this._length=0,this._maxLength=8,this.v=createSizedArray(this._maxLength),this.o=createSizedArray(this._maxLength),this.i=createSizedArray(this._maxLength)}ShapePath.prototype.setPathData=function(t,e){this.c=t,this.setLength(e);for(var r=0;r<e;)this.v[r]=pointPool.newElement(),this.o[r]=pointPool.newElement(),this.i[r]=pointPool.newElement(),r+=1},ShapePath.prototype.setLength=function(t){for(;this._maxLength<t;)this.doubleArrayLength();this._length=t},ShapePath.prototype.doubleArrayLength=function(){this.v=this.v.concat(createSizedArray(this._maxLength)),this.i=this.i.concat(createSizedArray(this._maxLength)),this.o=this.o.concat(createSizedArray(this._maxLength)),this._maxLength*=2},ShapePath.prototype.setXYAt=function(t,e,r,i,s){var a;switch(this._length=Math.max(this._length,i+1),this._length>=this._maxLength&&this.doubleArrayLength(),r){case"v":a=this.v;break;case"i":a=this.i;break;case"o":a=this.o;break;default:a=[]}(!a[i]||a[i]&&!s)&&(a[i]=pointPool.newElement()),a[i][0]=t,a[i][1]=e},ShapePath.prototype.setTripleAt=function(t,e,r,i,s,a,n,o){this.setXYAt(t,e,"v",n,o),this.setXYAt(r,i,"o",n,o),this.setXYAt(s,a,"i",n,o)},ShapePath.prototype.reverse=function(){var t=new ShapePath;t.setPathData(this.c,this._length);var e=this.v,r=this.o,i=this.i,s=0;this.c&&(t.setTripleAt(e[0][0],e[0][1],i[0][0],i[0][1],r[0][0],r[0][1],0,!1),s=1);var a,n=this._length-1,o=this._length;for(a=s;a<o;a+=1)t.setTripleAt(e[n][0],e[n][1],i[n][0],i[n][1],r[n][0],r[n][1],a,!1),n-=1;return t},ShapePath.prototype.length=function(){return this._length};var shapePool=(i=poolFactory(4,(function(){return new ShapePath}),(function(t){var e,r=t._length;for(e=0;e<r;e+=1)pointPool.release(t.v[e]),pointPool.release(t.i[e]),pointPool.release(t.o[e]),t.v[e]=null,t.i[e]=null,t.o[e]=null;t._length=0,t.c=!1})),i.clone=function(t){var e,r=i.newElement(),s=void 0===t._length?t.v.length:t._length;for(r.setLength(s),r.c=t.c,e=0;e<s;e+=1)r.setTripleAt(t.v[e][0],t.v[e][1],t.o[e][0],t.o[e][1],t.i[e][0],t.i[e][1],e);return r},i),i;function ShapeCollection(){this._length=0,this._maxLength=4,this.shapes=createSizedArray(this._maxLength)}ShapeCollection.prototype.addShape=function(t){this._length===this._maxLength&&(this.shapes=this.shapes.concat(createSizedArray(this._maxLength)),this._maxLength*=2),this.shapes[this._length]=t,this._length+=1},ShapeCollection.prototype.releaseShapes=function(){var t;for(t=0;t<this._length;t+=1)shapePool.release(this.shapes[t]);this._length=0};var shapeCollectionPool=function(){var t={newShapeCollection:function(){var t;return t=e?i[e-=1]:new ShapeCollection,t},release:function(t){var s,a=t._length;for(s=0;s<a;s+=1)shapePool.release(t.shapes[s]);t._length=0,e===r&&(i=pooling.double(i),r*=2),i[e]=t,e+=1}},e=0,r=4,i=createSizedArray(r);return t}(),ShapePropertyFactory=function(){var t=-999999;function e(t,e,r){var i,s,a,n,o,h,l,p,f,c=r.lastIndex,m=this.keyframes;if(t<m[0].t-this.offsetTime)i=m[0].s[0],a=!0,c=0;else if(t>=m[m.length-1].t-this.offsetTime)i=m[m.length-1].s?m[m.length-1].s[0]:m[m.length-2].e[0],a=!0;else{for(var u,d,y,g=c,v=m.length-1,b=!0;b&&(u=m[g],!((d=m[g+1]).t-this.offsetTime>t));)g<v-1?g+=1:b=!1;if(y=this.keyframesMetadata[g]||{},c=g,!(a=1===u.h)){if(t>=d.t-this.offsetTime)p=1;else if(t<u.t-this.offsetTime)p=0;else{var x;y.__fnct?x=y.__fnct:(x=BezierFactory.getBezierEasing(u.o.x,u.o.y,u.i.x,u.i.y).get,y.__fnct=x),p=x((t-(u.t-this.offsetTime))/(d.t-this.offsetTime-(u.t-this.offsetTime)))}s=d.s?d.s[0]:u.e[0]}i=u.s[0]}for(h=e._length,l=i.i[0].length,r.lastIndex=c,n=0;n<h;n+=1)for(o=0;o<l;o+=1)f=a?i.i[n][o]:i.i[n][o]+(s.i[n][o]-i.i[n][o])*p,e.i[n][o]=f,f=a?i.o[n][o]:i.o[n][o]+(s.o[n][o]-i.o[n][o])*p,e.o[n][o]=f,f=a?i.v[n][o]:i.v[n][o]+(s.v[n][o]-i.v[n][o])*p,e.v[n][o]=f}function r(){var e=this.comp.renderedFrame-this.offsetTime,r=this.keyframes[0].t-this.offsetTime,i=this.keyframes[this.keyframes.length-1].t-this.offsetTime,s=this._caching.lastFrame;return s!==t&&(s<r&&e<r||s>i&&e>i)||(this._caching.lastIndex=s<e?this._caching.lastIndex:0,this.interpolateShape(e,this.pv,this._caching)),this._caching.lastFrame=e,this.pv}function i(){this.paths=this.localShapeCollection}function s(t){(function(t,e){if(t._length!==e._length||t.c!==e.c)return!1;var r,i=t._length;for(r=0;r<i;r+=1)if(t.v[r][0]!==e.v[r][0]||t.v[r][1]!==e.v[r][1]||t.o[r][0]!==e.o[r][0]||t.o[r][1]!==e.o[r][1]||t.i[r][0]!==e.i[r][0]||t.i[r][1]!==e.i[r][1])return!1;return!0})(this.v,t)||(this.v=shapePool.clone(t),this.localShapeCollection.releaseShapes(),this.localShapeCollection.addShape(this.v),this._mdf=!0,this.paths=this.localShapeCollection)}function a(){if(this.elem.globalData.frameId!==this.frameId){if(!this.effectsSequence.length)return void(this._mdf=!1);if(this.lock)return void this.setVValue(this.pv);var t;this.lock=!0,this._mdf=!1,t=this.kf?this.pv:this.data.ks?this.data.ks.k:this.data.pt.k;var e,r=this.effectsSequence.length;for(e=0;e<r;e+=1)t=this.effectsSequence[e](t);this.setVValue(t),this.lock=!1,this.frameId=this.elem.globalData.frameId}}function n(t,e,r){this.propType="shape",this.comp=t.comp,this.container=t,this.elem=t,this.data=e,this.k=!1,this.kf=!1,this._mdf=!1;var s=3===r?e.pt.k:e.ks.k;this.v=shapePool.clone(s),this.pv=shapePool.clone(this.v),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.reset=i,this.effectsSequence=[]}function o(t){this.effectsSequence.push(t),this.container.addDynamicProperty(this)}function h(e,s,a){this.propType="shape",this.comp=e.comp,this.elem=e,this.container=e,this.offsetTime=e.data.st,this.keyframes=3===a?s.pt.k:s.ks.k,this.keyframesMetadata=[],this.k=!0,this.kf=!0;var n=this.keyframes[0].s[0].i.length;this.v=shapePool.newElement(),this.v.setPathData(this.keyframes[0].s[0].c,n),this.pv=shapePool.clone(this.v),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.lastFrame=t,this.reset=i,this._caching={lastFrame:t,lastIndex:0},this.effectsSequence=[r.bind(this)]}n.prototype.interpolateShape=e,n.prototype.getValue=a,n.prototype.setVValue=s,n.prototype.addEffect=o,h.prototype.getValue=a,h.prototype.interpolateShape=e,h.prototype.setVValue=s,h.prototype.addEffect=o;var l=function(){var t=roundCorner;function e(t,e){this.v=shapePool.newElement(),this.v.setPathData(!0,4),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.localShapeCollection.addShape(this.v),this.d=e.d,this.elem=t,this.comp=t.comp,this.frameId=-1,this.initDynamicPropertyContainer(t),this.p=PropertyFactory.getProp(t,e.p,1,0,this),this.s=PropertyFactory.getProp(t,e.s,1,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertEllToPath())}return e.prototype={reset:i,getValue:function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertEllToPath())},convertEllToPath:function(){var e=this.p.v[0],r=this.p.v[1],i=this.s.v[0]/2,s=this.s.v[1]/2,a=3!==this.d,n=this.v;n.v[0][0]=e,n.v[0][1]=r-s,n.v[1][0]=a?e+i:e-i,n.v[1][1]=r,n.v[2][0]=e,n.v[2][1]=r+s,n.v[3][0]=a?e-i:e+i,n.v[3][1]=r,n.i[0][0]=a?e-i*t:e+i*t,n.i[0][1]=r-s,n.i[1][0]=a?e+i:e-i,n.i[1][1]=r-s*t,n.i[2][0]=a?e+i*t:e-i*t,n.i[2][1]=r+s,n.i[3][0]=a?e-i:e+i,n.i[3][1]=r+s*t,n.o[0][0]=a?e+i*t:e-i*t,n.o[0][1]=r-s,n.o[1][0]=a?e+i:e-i,n.o[1][1]=r+s*t,n.o[2][0]=a?e-i*t:e+i*t,n.o[2][1]=r+s,n.o[3][0]=a?e-i:e+i,n.o[3][1]=r-s*t}},extendPrototype([DynamicPropertyContainer],e),e}(),p=function(){function t(t,e){this.v=shapePool.newElement(),this.v.setPathData(!0,0),this.elem=t,this.comp=t.comp,this.data=e,this.frameId=-1,this.d=e.d,this.initDynamicPropertyContainer(t),1===e.sy?(this.ir=PropertyFactory.getProp(t,e.ir,0,0,this),this.is=PropertyFactory.getProp(t,e.is,0,.01,this),this.convertToPath=this.convertStarToPath):this.convertToPath=this.convertPolygonToPath,this.pt=PropertyFactory.getProp(t,e.pt,0,0,this),this.p=PropertyFactory.getProp(t,e.p,1,0,this),this.r=PropertyFactory.getProp(t,e.r,0,degToRads,this),this.or=PropertyFactory.getProp(t,e.or,0,0,this),this.os=PropertyFactory.getProp(t,e.os,0,.01,this),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertToPath())}return t.prototype={reset:i,getValue:function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertToPath())},convertStarToPath:function(){var t,e,r,i,s=2*Math.floor(this.pt.v),a=2*Math.PI/s,n=!0,o=this.or.v,h=this.ir.v,l=this.os.v,p=this.is.v,f=2*Math.PI*o/(2*s),c=2*Math.PI*h/(2*s),m=-Math.PI/2;m+=this.r.v;var u=3===this.data.d?-1:1;for(this.v._length=0,t=0;t<s;t+=1){r=n?l:p,i=n?f:c;var d=(e=n?o:h)*Math.cos(m),y=e*Math.sin(m),g=0===d&&0===y?0:y/Math.sqrt(d*d+y*y),v=0===d&&0===y?0:-d/Math.sqrt(d*d+y*y);d+=+this.p.v[0],y+=+this.p.v[1],this.v.setTripleAt(d,y,d-g*i*r*u,y-v*i*r*u,d+g*i*r*u,y+v*i*r*u,t,!0),n=!n,m+=a*u}},convertPolygonToPath:function(){var t,e=Math.floor(this.pt.v),r=2*Math.PI/e,i=this.or.v,s=this.os.v,a=2*Math.PI*i/(4*e),n=.5*-Math.PI,o=3===this.data.d?-1:1;for(n+=this.r.v,this.v._length=0,t=0;t<e;t+=1){var h=i*Math.cos(n),l=i*Math.sin(n),p=0===h&&0===l?0:l/Math.sqrt(h*h+l*l),f=0===h&&0===l?0:-h/Math.sqrt(h*h+l*l);h+=+this.p.v[0],l+=+this.p.v[1],this.v.setTripleAt(h,l,h-p*a*s*o,l-f*a*s*o,h+p*a*s*o,l+f*a*s*o,t,!0),n+=r*o}this.paths.length=0,this.paths[0]=this.v}},extendPrototype([DynamicPropertyContainer],t),t}(),f=function(){function t(t,e){this.v=shapePool.newElement(),this.v.c=!0,this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.elem=t,this.comp=t.comp,this.frameId=-1,this.d=e.d,this.initDynamicPropertyContainer(t),this.p=PropertyFactory.getProp(t,e.p,1,0,this),this.s=PropertyFactory.getProp(t,e.s,1,0,this),this.r=PropertyFactory.getProp(t,e.r,0,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertRectToPath())}return t.prototype={convertRectToPath:function(){var t=this.p.v[0],e=this.p.v[1],r=this.s.v[0]/2,i=this.s.v[1]/2,s=bmMin(r,i,this.r.v),a=s*(1-roundCorner);this.v._length=0,2===this.d||1===this.d?(this.v.setTripleAt(t+r,e-i+s,t+r,e-i+s,t+r,e-i+a,0,!0),this.v.setTripleAt(t+r,e+i-s,t+r,e+i-a,t+r,e+i-s,1,!0),0!==s?(this.v.setTripleAt(t+r-s,e+i,t+r-s,e+i,t+r-a,e+i,2,!0),this.v.setTripleAt(t-r+s,e+i,t-r+a,e+i,t-r+s,e+i,3,!0),this.v.setTripleAt(t-r,e+i-s,t-r,e+i-s,t-r,e+i-a,4,!0),this.v.setTripleAt(t-r,e-i+s,t-r,e-i+a,t-r,e-i+s,5,!0),this.v.setTripleAt(t-r+s,e-i,t-r+s,e-i,t-r+a,e-i,6,!0),this.v.setTripleAt(t+r-s,e-i,t+r-a,e-i,t+r-s,e-i,7,!0)):(this.v.setTripleAt(t-r,e+i,t-r+a,e+i,t-r,e+i,2),this.v.setTripleAt(t-r,e-i,t-r,e-i+a,t-r,e-i,3))):(this.v.setTripleAt(t+r,e-i+s,t+r,e-i+a,t+r,e-i+s,0,!0),0!==s?(this.v.setTripleAt(t+r-s,e-i,t+r-s,e-i,t+r-a,e-i,1,!0),this.v.setTripleAt(t-r+s,e-i,t-r+a,e-i,t-r+s,e-i,2,!0),this.v.setTripleAt(t-r,e-i+s,t-r,e-i+s,t-r,e-i+a,3,!0),this.v.setTripleAt(t-r,e+i-s,t-r,e+i-a,t-r,e+i-s,4,!0),this.v.setTripleAt(t-r+s,e+i,t-r+s,e+i,t-r+a,e+i,5,!0),this.v.setTripleAt(t+r-s,e+i,t+r-a,e+i,t+r-s,e+i,6,!0),this.v.setTripleAt(t+r,e+i-s,t+r,e+i-s,t+r,e+i-a,7,!0)):(this.v.setTripleAt(t-r,e-i,t-r+a,e-i,t-r,e-i,1,!0),this.v.setTripleAt(t-r,e+i,t-r,e+i-a,t-r,e+i,2,!0),this.v.setTripleAt(t+r,e+i,t+r-a,e+i,t+r,e+i,3,!0)))},getValue:function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertRectToPath())},reset:i},extendPrototype([DynamicPropertyContainer],t),t}();var c={getShapeProp:function(t,e,r){var i;return 3===r||4===r?i=(3===r?e.pt:e.ks).k.length?new h(t,e,r):new n(t,e,r):5===r?i=new f(t,e):6===r?i=new l(t,e):7===r&&(i=new p(t,e)),i.k&&t.addDynamicProperty(i),i},getConstructorFunction:function(){return n},getKeyframedConstructorFunction:function(){return h}};return c}(),Matrix=function(){var t=Math.cos,e=Math.sin,r=Math.tan,i=Math.round;function s(){return this.props[0]=1,this.props[1]=0,this.props[2]=0,this.props[3]=0,this.props[4]=0,this.props[5]=1,this.props[6]=0,this.props[7]=0,this.props[8]=0,this.props[9]=0,this.props[10]=1,this.props[11]=0,this.props[12]=0,this.props[13]=0,this.props[14]=0,this.props[15]=1,this}function a(r){if(0===r)return this;var i=t(r),s=e(r);return this._t(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1)}function n(r){if(0===r)return this;var i=t(r),s=e(r);return this._t(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1)}function o(r){if(0===r)return this;var i=t(r),s=e(r);return this._t(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1)}function h(r){if(0===r)return this;var i=t(r),s=e(r);return this._t(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1)}function l(t,e){return this._t(1,e,t,1,0,0)}function p(t,e){return this.shear(r(t),r(e))}function f(i,s){var a=t(s),n=e(s);return this._t(a,n,0,0,-n,a,0,0,0,0,1,0,0,0,0,1)._t(1,0,0,0,r(i),1,0,0,0,0,1,0,0,0,0,1)._t(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1)}function c(t,e,r){return!r&&0!==r&&(r=1),1===t&&1===e&&1===r?this:this._t(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1)}function m(t,e,r,i,s,a,n,o,h,l,p,f,c,m,u,d){return this.props[0]=t,this.props[1]=e,this.props[2]=r,this.props[3]=i,this.props[4]=s,this.props[5]=a,this.props[6]=n,this.props[7]=o,this.props[8]=h,this.props[9]=l,this.props[10]=p,this.props[11]=f,this.props[12]=c,this.props[13]=m,this.props[14]=u,this.props[15]=d,this}function u(t,e,r){return r=r||0,0!==t||0!==e||0!==r?this._t(1,0,0,0,0,1,0,0,0,0,1,0,t,e,r,1):this}function d(t,e,r,i,s,a,n,o,h,l,p,f,c,m,u,d){var y=this.props;if(1===t&&0===e&&0===r&&0===i&&0===s&&1===a&&0===n&&0===o&&0===h&&0===l&&1===p&&0===f)return y[12]=y[12]*t+y[15]*c,y[13]=y[13]*a+y[15]*m,y[14]=y[14]*p+y[15]*u,y[15]*=d,this._identityCalculated=!1,this;var g=y[0],v=y[1],b=y[2],x=y[3],P=y[4],S=y[5],E=y[6],C=y[7],_=y[8],k=y[9],A=y[10],T=y[11],M=y[12],D=y[13],w=y[14],F=y[15];return y[0]=g*t+v*s+b*h+x*c,y[1]=g*e+v*a+b*l+x*m,y[2]=g*r+v*n+b*p+x*u,y[3]=g*i+v*o+b*f+x*d,y[4]=P*t+S*s+E*h+C*c,y[5]=P*e+S*a+E*l+C*m,y[6]=P*r+S*n+E*p+C*u,y[7]=P*i+S*o+E*f+C*d,y[8]=_*t+k*s+A*h+T*c,y[9]=_*e+k*a+A*l+T*m,y[10]=_*r+k*n+A*p+T*u,y[11]=_*i+k*o+A*f+T*d,y[12]=M*t+D*s+w*h+F*c,y[13]=M*e+D*a+w*l+F*m,y[14]=M*r+D*n+w*p+F*u,y[15]=M*i+D*o+w*f+F*d,this._identityCalculated=!1,this}function y(t){var e=t.props;return this.transform(e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8],e[9],e[10],e[11],e[12],e[13],e[14],e[15])}function g(){return this._identityCalculated||(this._identity=!(1!==this.props[0]||0!==this.props[1]||0!==this.props[2]||0!==this.props[3]||0!==this.props[4]||1!==this.props[5]||0!==this.props[6]||0!==this.props[7]||0!==this.props[8]||0!==this.props[9]||1!==this.props[10]||0!==this.props[11]||0!==this.props[12]||0!==this.props[13]||0!==this.props[14]||1!==this.props[15]),this._identityCalculated=!0),this._identity}function v(t){for(var e=0;e<16;){if(t.props[e]!==this.props[e])return!1;e+=1}return!0}function b(t){var e;for(e=0;e<16;e+=1)t.props[e]=this.props[e];return t}function x(t){var e;for(e=0;e<16;e+=1)this.props[e]=t[e]}function P(t,e,r){return{x:t*this.props[0]+e*this.props[4]+r*this.props[8]+this.props[12],y:t*this.props[1]+e*this.props[5]+r*this.props[9]+this.props[13],z:t*this.props[2]+e*this.props[6]+r*this.props[10]+this.props[14]}}function S(t,e,r){return t*this.props[0]+e*this.props[4]+r*this.props[8]+this.props[12]}function E(t,e,r){return t*this.props[1]+e*this.props[5]+r*this.props[9]+this.props[13]}function C(t,e,r){return t*this.props[2]+e*this.props[6]+r*this.props[10]+this.props[14]}function _(){var t=this.props[0]*this.props[5]-this.props[1]*this.props[4],e=this.props[5]/t,r=-this.props[1]/t,i=-this.props[4]/t,s=this.props[0]/t,a=(this.props[4]*this.props[13]-this.props[5]*this.props[12])/t,n=-(this.props[0]*this.props[13]-this.props[1]*this.props[12])/t,o=new Matrix;return o.props[0]=e,o.props[1]=r,o.props[4]=i,o.props[5]=s,o.props[12]=a,o.props[13]=n,o}function k(t){return this.getInverseMatrix().applyToPointArray(t[0],t[1],t[2]||0)}function A(t){var e,r=t.length,i=[];for(e=0;e<r;e+=1)i[e]=k(t[e]);return i}function T(t,e,r){var i=createTypedArray("float32",6);if(this.isIdentity())i[0]=t[0],i[1]=t[1],i[2]=e[0],i[3]=e[1],i[4]=r[0],i[5]=r[1];else{var s=this.props[0],a=this.props[1],n=this.props[4],o=this.props[5],h=this.props[12],l=this.props[13];i[0]=t[0]*s+t[1]*n+h,i[1]=t[0]*a+t[1]*o+l,i[2]=e[0]*s+e[1]*n+h,i[3]=e[0]*a+e[1]*o+l,i[4]=r[0]*s+r[1]*n+h,i[5]=r[0]*a+r[1]*o+l}return i}function M(t,e,r){return this.isIdentity()?[t,e,r]:[t*this.props[0]+e*this.props[4]+r*this.props[8]+this.props[12],t*this.props[1]+e*this.props[5]+r*this.props[9]+this.props[13],t*this.props[2]+e*this.props[6]+r*this.props[10]+this.props[14]]}function D(t,e){if(this.isIdentity())return t+","+e;var r=this.props;return Math.round(100*(t*r[0]+e*r[4]+r[12]))/100+","+Math.round(100*(t*r[1]+e*r[5]+r[13]))/100}function w(){for(var t=0,e=this.props,r="matrix3d(";t<16;)r+=i(1e4*e[t])/1e4,r+=15===t?")":",",t+=1;return r}function F(t){return t<1e-6&&t>0||t>-1e-6&&t<0?i(1e4*t)/1e4:t}function I(){var t=this.props;return"matrix("+F(t[0])+","+F(t[1])+","+F(t[4])+","+F(t[5])+","+F(t[12])+","+F(t[13])+")"}return function(){this.reset=s,this.rotate=a,this.rotateX=n,this.rotateY=o,this.rotateZ=h,this.skew=p,this.skewFromAxis=f,this.shear=l,this.scale=c,this.setTransform=m,this.translate=u,this.transform=d,this.multiply=y,this.applyToPoint=P,this.applyToX=S,this.applyToY=E,this.applyToZ=C,this.applyToPointArray=M,this.applyToTriplePoints=T,this.applyToPointStringified=D,this.toCSS=w,this.to2dCSS=I,this.clone=b,this.cloneFromProps=x,this.equals=v,this.inversePoints=A,this.inversePoint=k,this.getInverseMatrix=_,this._t=this.transform,this.isIdentity=g,this._identity=!0,this._identityCalculated=!1,this.props=createTypedArray("float32",16),this.reset()}}();function _typeof$3(t){return(_typeof$3="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var lottie={},standalone="__[STANDALONE]__",animationData="__[ANIMATIONDATA]__",renderer="";function setLocation(t){setLocationHref(t)}function searchAnimations(){!0===standalone?animationManager.searchAnimations(animationData,standalone,renderer):animationManager.searchAnimations()}function setSubframeRendering(t){setSubframeEnabled(t)}function setPrefix(t){setIdPrefix(t)}function loadAnimation(t){return!0===standalone&&(t.animationData=JSON.parse(animationData)),animationManager.loadAnimation(t)}function setQuality(t){if("string"==typeof t)switch(t){case"high":setDefaultCurveSegments(200);break;default:case"medium":setDefaultCurveSegments(50);break;case"low":setDefaultCurveSegments(10)}else!isNaN(t)&&t>1&&setDefaultCurveSegments(t);getDefaultCurveSegments()>=50?roundValues(!1):roundValues(!0)}function inBrowser(){return"undefined"!=typeof navigator}function installPlugin(t,e){"expressions"===t&&setExpressionsPlugin(e)}function getFactory(t){switch(t){case"propertyFactory":return PropertyFactory;case"shapePropertyFactory":return ShapePropertyFactory;case"matrix":return Matrix;default:return null}}function checkReady(){"complete"===document.readyState&&(clearInterval(readyStateCheckInterval),searchAnimations())}function getQueryVariable(t){for(var e=queryString.split("&"),r=0;r<e.length;r+=1){var i=e[r].split("=");if(decodeURIComponent(i[0])==t)return decodeURIComponent(i[1])}return null}lottie.play=animationManager.play,lottie.pause=animationManager.pause,lottie.setLocationHref=setLocation,lottie.togglePause=animationManager.togglePause,lottie.setSpeed=animationManager.setSpeed,lottie.setDirection=animationManager.setDirection,lottie.stop=animationManager.stop,lottie.searchAnimations=searchAnimations,lottie.registerAnimation=animationManager.registerAnimation,lottie.loadAnimation=loadAnimation,lottie.setSubframeRendering=setSubframeRendering,lottie.resize=animationManager.resize,lottie.goToAndStop=animationManager.goToAndStop,lottie.destroy=animationManager.destroy,lottie.setQuality=setQuality,lottie.inBrowser=inBrowser,lottie.installPlugin=installPlugin,lottie.freeze=animationManager.freeze,lottie.unfreeze=animationManager.unfreeze,lottie.setVolume=animationManager.setVolume,lottie.mute=animationManager.mute,lottie.unmute=animationManager.unmute,lottie.getRegisteredAnimations=animationManager.getRegisteredAnimations,lottie.useWebWorker=setWebWorker,lottie.setIDPrefix=setPrefix,lottie.__getFactory=getFactory,lottie.version="5.12.2";var queryString="";if(standalone){var scripts=document.getElementsByTagName("script"),index=scripts.length-1,myScript=scripts[index]||{src:""};queryString=myScript.src?myScript.src.replace(/^[^\?]+\??/,""):"",renderer=getQueryVariable("renderer")}var readyStateCheckInterval=setInterval(checkReady,100);try{("object"!==_typeof$3(exports)||void 0===module)&&!__webpack_require__("3c35")&&(window.bodymovin=lottie)}catch(t){}var ShapeModifiers=function(){var t={},e={};return t.registerModifier=function(t,r){e[t]||(e[t]=r)},t.getModifier=function(t,r,i){return new e[t](r,i)},t}();function ShapeModifier(){}function TrimModifier(){}function PuckerAndBloatModifier(){}ShapeModifier.prototype.initModifierProperties=function(){},ShapeModifier.prototype.addShapeToModifier=function(){},ShapeModifier.prototype.addShape=function(t){if(!this.closed){t.sh.container.addDynamicProperty(t.sh);var e={shape:t.sh,data:t,localShapeCollection:shapeCollectionPool.newShapeCollection()};this.shapes.push(e),this.addShapeToModifier(e),this._isAnimated&&t.setAsAnimated()}},ShapeModifier.prototype.init=function(t,e){this.shapes=[],this.elem=t,this.initDynamicPropertyContainer(t),this.initModifierProperties(t,e),this.frameId=initialDefaultFrame,this.closed=!1,this.k=!1,this.dynamicProperties.length?this.k=!0:this.getValue(!0)},ShapeModifier.prototype.processKeys=function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties())},extendPrototype([DynamicPropertyContainer],ShapeModifier),extendPrototype([ShapeModifier],TrimModifier),TrimModifier.prototype.initModifierProperties=function(t,e){this.s=PropertyFactory.getProp(t,e.s,0,.01,this),this.e=PropertyFactory.getProp(t,e.e,0,.01,this),this.o=PropertyFactory.getProp(t,e.o,0,0,this),this.sValue=0,this.eValue=0,this.getValue=this.processKeys,this.m=e.m,this._isAnimated=!!this.s.effectsSequence.length||!!this.e.effectsSequence.length||!!this.o.effectsSequence.length},TrimModifier.prototype.addShapeToModifier=function(t){t.pathsData=[]},TrimModifier.prototype.calculateShapeEdges=function(t,e,r,i,s){var a=[];e<=1?a.push({s:t,e:e}):t>=1?a.push({s:t-1,e:e-1}):(a.push({s:t,e:1}),a.push({s:0,e:e-1}));var n,o,h=[],l=a.length;for(n=0;n<l;n+=1)if(!((o=a[n]).e*s<i||o.s*s>i+r)){var p,f;p=o.s*s<=i?0:(o.s*s-i)/r,f=o.e*s>=i+r?1:(o.e*s-i)/r,h.push([p,f])}return h.length||h.push([0,0]),h},TrimModifier.prototype.releasePathsData=function(t){var e,r=t.length;for(e=0;e<r;e+=1)segmentsLengthPool.release(t[e]);return t.length=0,t},TrimModifier.prototype.processShapes=function(t){var e,r;if(this._mdf||t){var i=this.o.v%360/360;if(i<0&&(i+=1),(e=this.s.v>1?1+i:this.s.v<0?0+i:this.s.v+i)>(r=this.e.v>1?1+i:this.e.v<0?0+i:this.e.v+i)){var s=e;e=r,r=s}e=1e-4*Math.round(1e4*e),r=1e-4*Math.round(1e4*r),this.sValue=e,this.eValue=r}else e=this.sValue,r=this.eValue;var a,n,o,h,l,p,f,c=this.shapes.length,m=0;if(r===e)for(n=0;n<c;n+=1)this.shapes[n].localShapeCollection.releaseShapes(),this.shapes[n].shape._mdf=!0,this.shapes[n].shape.paths=this.shapes[n].localShapeCollection,this._mdf&&(this.shapes[n].pathsData.length=0);else if(1===r&&0===e||0===r&&1===e){if(this._mdf)for(n=0;n<c;n+=1)this.shapes[n].pathsData.length=0,this.shapes[n].shape._mdf=!0}else{var u,d,y=[];for(n=0;n<c;n+=1)if((u=this.shapes[n]).shape._mdf||this._mdf||t||2===this.m){if(h=(a=u.shape.paths)._length,f=0,!u.shape._mdf&&u.pathsData.length)f=u.totalShapeLength;else{for(l=this.releasePathsData(u.pathsData),o=0;o<h;o+=1)p=bez.getSegmentsLength(a.shapes[o]),l.push(p),f+=p.totalLength;u.totalShapeLength=f,u.pathsData=l}m+=f,u.shape._mdf=!0}else u.shape.paths=u.localShapeCollection;var g,v=e,b=r,x=0;for(n=c-1;n>=0;n-=1)if((u=this.shapes[n]).shape._mdf){for((d=u.localShapeCollection).releaseShapes(),2===this.m&&c>1?(g=this.calculateShapeEdges(e,r,u.totalShapeLength,x,m),x+=u.totalShapeLength):g=[[v,b]],h=g.length,o=0;o<h;o+=1){v=g[o][0],b=g[o][1],y.length=0,b<=1?y.push({s:u.totalShapeLength*v,e:u.totalShapeLength*b}):v>=1?y.push({s:u.totalShapeLength*(v-1),e:u.totalShapeLength*(b-1)}):(y.push({s:u.totalShapeLength*v,e:u.totalShapeLength}),y.push({s:0,e:u.totalShapeLength*(b-1)}));var P=this.addShapes(u,y[0]);if(y[0].s!==y[0].e){if(y.length>1)if(u.shape.paths.shapes[u.shape.paths._length-1].c){var S=P.pop();this.addPaths(P,d),P=this.addShapes(u,y[1],S)}else this.addPaths(P,d),P=this.addShapes(u,y[1]);this.addPaths(P,d)}}u.shape.paths=d}}},TrimModifier.prototype.addPaths=function(t,e){var r,i=t.length;for(r=0;r<i;r+=1)e.addShape(t[r])},TrimModifier.prototype.addSegment=function(t,e,r,i,s,a,n){s.setXYAt(e[0],e[1],"o",a),s.setXYAt(r[0],r[1],"i",a+1),n&&s.setXYAt(t[0],t[1],"v",a),s.setXYAt(i[0],i[1],"v",a+1)},TrimModifier.prototype.addSegmentFromArray=function(t,e,r,i){e.setXYAt(t[1],t[5],"o",r),e.setXYAt(t[2],t[6],"i",r+1),i&&e.setXYAt(t[0],t[4],"v",r),e.setXYAt(t[3],t[7],"v",r+1)},TrimModifier.prototype.addShapes=function(t,e,r){var i,s,a,n,o,h,l,p,f=t.pathsData,c=t.shape.paths.shapes,m=t.shape.paths._length,u=0,d=[],y=!0;for(r?(o=r._length,p=r._length):(r=shapePool.newElement(),o=0,p=0),d.push(r),i=0;i<m;i+=1){for(h=f[i].lengths,r.c=c[i].c,a=c[i].c?h.length:h.length+1,s=1;s<a;s+=1)if(u+(n=h[s-1]).addedLength<e.s)u+=n.addedLength,r.c=!1;else{if(u>e.e){r.c=!1;break}e.s<=u&&e.e>=u+n.addedLength?(this.addSegment(c[i].v[s-1],c[i].o[s-1],c[i].i[s],c[i].v[s],r,o,y),y=!1):(l=bez.getNewSegment(c[i].v[s-1],c[i].v[s],c[i].o[s-1],c[i].i[s],(e.s-u)/n.addedLength,(e.e-u)/n.addedLength,h[s-1]),this.addSegmentFromArray(l,r,o,y),y=!1,r.c=!1),u+=n.addedLength,o+=1}if(c[i].c&&h.length){if(n=h[s-1],u<=e.e){var g=h[s-1].addedLength;e.s<=u&&e.e>=u+g?(this.addSegment(c[i].v[s-1],c[i].o[s-1],c[i].i[0],c[i].v[0],r,o,y),y=!1):(l=bez.getNewSegment(c[i].v[s-1],c[i].v[0],c[i].o[s-1],c[i].i[0],(e.s-u)/g,(e.e-u)/g,h[s-1]),this.addSegmentFromArray(l,r,o,y),y=!1,r.c=!1)}else r.c=!1;u+=n.addedLength,o+=1}if(r._length&&(r.setXYAt(r.v[p][0],r.v[p][1],"i",p),r.setXYAt(r.v[r._length-1][0],r.v[r._length-1][1],"o",r._length-1)),u>e.e)break;i<m-1&&(r=shapePool.newElement(),y=!0,d.push(r),o=0)}return d},extendPrototype([ShapeModifier],PuckerAndBloatModifier),PuckerAndBloatModifier.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.amount=PropertyFactory.getProp(t,e.a,0,null,this),this._isAnimated=!!this.amount.effectsSequence.length},PuckerAndBloatModifier.prototype.processPath=function(t,e){var r=e/100,i=[0,0],s=t._length,a=0;for(a=0;a<s;a+=1)i[0]+=t.v[a][0],i[1]+=t.v[a][1];i[0]/=s,i[1]/=s;var n,o,h,l,p,f,c=shapePool.newElement();for(c.c=t.c,a=0;a<s;a+=1)n=t.v[a][0]+(i[0]-t.v[a][0])*r,o=t.v[a][1]+(i[1]-t.v[a][1])*r,h=t.o[a][0]+(i[0]-t.o[a][0])*-r,l=t.o[a][1]+(i[1]-t.o[a][1])*-r,p=t.i[a][0]+(i[0]-t.i[a][0])*-r,f=t.i[a][1]+(i[1]-t.i[a][1])*-r,c.setTripleAt(n,o,h,l,p,f,a);return c},PuckerAndBloatModifier.prototype.processShapes=function(t){var e,r,i,s,a,n,o=this.shapes.length,h=this.amount.v;if(0!==h)for(r=0;r<o;r+=1){if(n=(a=this.shapes[r]).localShapeCollection,a.shape._mdf||this._mdf||t)for(n.releaseShapes(),a.shape._mdf=!0,e=a.shape.paths.shapes,s=a.shape.paths._length,i=0;i<s;i+=1)n.addShape(this.processPath(e[i],h));a.shape.paths=a.localShapeCollection}this.dynamicProperties.length||(this._mdf=!1)};var TransformPropertyFactory=function(){var t=[0,0];function e(t,e,r){if(this.elem=t,this.frameId=-1,this.propType="transform",this.data=e,this.v=new Matrix,this.pre=new Matrix,this.appliedTransformations=0,this.initDynamicPropertyContainer(r||t),e.p&&e.p.s?(this.px=PropertyFactory.getProp(t,e.p.x,0,0,this),this.py=PropertyFactory.getProp(t,e.p.y,0,0,this),e.p.z&&(this.pz=PropertyFactory.getProp(t,e.p.z,0,0,this))):this.p=PropertyFactory.getProp(t,e.p||{k:[0,0,0]},1,0,this),e.rx){if(this.rx=PropertyFactory.getProp(t,e.rx,0,degToRads,this),this.ry=PropertyFactory.getProp(t,e.ry,0,degToRads,this),this.rz=PropertyFactory.getProp(t,e.rz,0,degToRads,this),e.or.k[0].ti){var i,s=e.or.k.length;for(i=0;i<s;i+=1)e.or.k[i].to=null,e.or.k[i].ti=null}this.or=PropertyFactory.getProp(t,e.or,1,degToRads,this),this.or.sh=!0}else this.r=PropertyFactory.getProp(t,e.r||{k:0},0,degToRads,this);e.sk&&(this.sk=PropertyFactory.getProp(t,e.sk,0,degToRads,this),this.sa=PropertyFactory.getProp(t,e.sa,0,degToRads,this)),this.a=PropertyFactory.getProp(t,e.a||{k:[0,0,0]},1,0,this),this.s=PropertyFactory.getProp(t,e.s||{k:[100,100,100]},1,.01,this),e.o?this.o=PropertyFactory.getProp(t,e.o,0,.01,t):this.o={_mdf:!1,v:1},this._isDirty=!0,this.dynamicProperties.length||this.getValue(!0)}return e.prototype={applyToMatrix:function(t){var e=this._mdf;this.iterateDynamicProperties(),this._mdf=this._mdf||e,this.a&&t.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.s&&t.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&t.skewFromAxis(-this.sk.v,this.sa.v),this.r?t.rotate(-this.r.v):t.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.data.p.s?this.data.p.z?t.translate(this.px.v,this.py.v,-this.pz.v):t.translate(this.px.v,this.py.v,0):t.translate(this.p.v[0],this.p.v[1],-this.p.v[2])},getValue:function(e){if(this.elem.globalData.frameId!==this.frameId){if(this._isDirty&&(this.precalculateMatrix(),this._isDirty=!1),this.iterateDynamicProperties(),this._mdf||e){var r;if(this.v.cloneFromProps(this.pre.props),this.appliedTransformations<1&&this.v.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations<2&&this.v.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&this.appliedTransformations<3&&this.v.skewFromAxis(-this.sk.v,this.sa.v),this.r&&this.appliedTransformations<4?this.v.rotate(-this.r.v):!this.r&&this.appliedTransformations<4&&this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.autoOriented){var i,s;if(r=this.elem.globalData.frameRate,this.p&&this.p.keyframes&&this.p.getValueAtTime)this.p._caching.lastFrame+this.p.offsetTime<=this.p.keyframes[0].t?(i=this.p.getValueAtTime((this.p.keyframes[0].t+.01)/r,0),s=this.p.getValueAtTime(this.p.keyframes[0].t/r,0)):this.p._caching.lastFrame+this.p.offsetTime>=this.p.keyframes[this.p.keyframes.length-1].t?(i=this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length-1].t/r,0),s=this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length-1].t-.05)/r,0)):(i=this.p.pv,s=this.p.getValueAtTime((this.p._caching.lastFrame+this.p.offsetTime-.01)/r,this.p.offsetTime));else if(this.px&&this.px.keyframes&&this.py.keyframes&&this.px.getValueAtTime&&this.py.getValueAtTime){i=[],s=[];var a=this.px,n=this.py;a._caching.lastFrame+a.offsetTime<=a.keyframes[0].t?(i[0]=a.getValueAtTime((a.keyframes[0].t+.01)/r,0),i[1]=n.getValueAtTime((n.keyframes[0].t+.01)/r,0),s[0]=a.getValueAtTime(a.keyframes[0].t/r,0),s[1]=n.getValueAtTime(n.keyframes[0].t/r,0)):a._caching.lastFrame+a.offsetTime>=a.keyframes[a.keyframes.length-1].t?(i[0]=a.getValueAtTime(a.keyframes[a.keyframes.length-1].t/r,0),i[1]=n.getValueAtTime(n.keyframes[n.keyframes.length-1].t/r,0),s[0]=a.getValueAtTime((a.keyframes[a.keyframes.length-1].t-.01)/r,0),s[1]=n.getValueAtTime((n.keyframes[n.keyframes.length-1].t-.01)/r,0)):(i=[a.pv,n.pv],s[0]=a.getValueAtTime((a._caching.lastFrame+a.offsetTime-.01)/r,a.offsetTime),s[1]=n.getValueAtTime((n._caching.lastFrame+n.offsetTime-.01)/r,n.offsetTime))}else i=s=t;this.v.rotate(-Math.atan2(i[1]-s[1],i[0]-s[0]))}this.data.p&&this.data.p.s?this.data.p.z?this.v.translate(this.px.v,this.py.v,-this.pz.v):this.v.translate(this.px.v,this.py.v,0):this.v.translate(this.p.v[0],this.p.v[1],-this.p.v[2])}this.frameId=this.elem.globalData.frameId}},precalculateMatrix:function(){if(!(this.appliedTransformations=0,this.pre.reset(),this.a.effectsSequence.length||(this.pre.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations=1,this.s.effectsSequence.length))){if(this.pre.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.appliedTransformations=2,this.sk){if(this.sk.effectsSequence.length||this.sa.effectsSequence.length)return;this.pre.skewFromAxis(-this.sk.v,this.sa.v),this.appliedTransformations=3}this.r?this.r.effectsSequence.length||(this.pre.rotate(-this.r.v),this.appliedTransformations=4):!this.rz.effectsSequence.length&&!this.ry.effectsSequence.length&&!this.rx.effectsSequence.length&&!this.or.effectsSequence.length&&(this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.appliedTransformations=4)}},autoOrient:function(){}},extendPrototype([DynamicPropertyContainer],e),e.prototype.addDynamicProperty=function(t){this._addDynamicProperty(t),this.elem.addDynamicProperty(t),this._isDirty=!0},e.prototype._addDynamicProperty=DynamicPropertyContainer.prototype.addDynamicProperty,{getTransformProperty:function(t,r,i){return new e(t,r,i)}}}();function RepeaterModifier(){}function RoundCornersModifier(){}function floatEqual(t,e){return 1e5*Math.abs(t-e)<=Math.min(Math.abs(t),Math.abs(e))}function floatZero(t){return Math.abs(t)<=1e-5}function lerp(t,e,r){return t*(1-r)+e*r}function lerpPoint(t,e,r){return[lerp(t[0],e[0],r),lerp(t[1],e[1],r)]}function quadRoots(t,e,r){if(0===t)return[];var i=e*e-4*t*r;if(i<0)return[];var s=-e/(2*t);if(0===i)return[s];var a=Math.sqrt(i)/(2*t);return[s-a,s+a]}function polynomialCoefficients(t,e,r,i){return[3*e-t-3*r+i,3*t-6*e+3*r,-3*t+3*e,t]}function singlePoint(t){return new PolynomialBezier(t,t,t,t,!1)}function PolynomialBezier(t,e,r,i,s){s&&pointEqual(t,e)&&(e=lerpPoint(t,i,1/3)),s&&pointEqual(r,i)&&(r=lerpPoint(t,i,2/3));var a=polynomialCoefficients(t[0],e[0],r[0],i[0]),n=polynomialCoefficients(t[1],e[1],r[1],i[1]);this.a=[a[0],n[0]],this.b=[a[1],n[1]],this.c=[a[2],n[2]],this.d=[a[3],n[3]],this.points=[t,e,r,i]}function extrema(t,e){var r=t.points[0][e],i=t.points[t.points.length-1][e];if(r>i){var s=i;i=r,r=s}for(var a=quadRoots(3*t.a[e],2*t.b[e],t.c[e]),n=0;n<a.length;n+=1)if(a[n]>0&&a[n]<1){var o=t.point(a[n])[e];o<r?r=o:o>i&&(i=o)}return{min:r,max:i}}function intersectData(t,e,r){var i=t.boundingBox();return{cx:i.cx,cy:i.cy,width:i.width,height:i.height,bez:t,t:(e+r)/2,t1:e,t2:r}}function splitData(t){var e=t.bez.split(.5);return[intersectData(e[0],t.t1,t.t),intersectData(e[1],t.t,t.t2)]}function boxIntersect(t,e){return 2*Math.abs(t.cx-e.cx)<t.width+e.width&&2*Math.abs(t.cy-e.cy)<t.height+e.height}function intersectsImpl(t,e,r,i,s,a){if(boxIntersect(t,e)){if(r>=a||t.width<=i&&t.height<=i&&e.width<=i&&e.height<=i)return void s.push([t.t,e.t]);var n=splitData(t),o=splitData(e);intersectsImpl(n[0],o[0],r+1,i,s,a),intersectsImpl(n[0],o[1],r+1,i,s,a),intersectsImpl(n[1],o[0],r+1,i,s,a),intersectsImpl(n[1],o[1],r+1,i,s,a)}}function crossProduct(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function lineIntersection(t,e,r,i){var s=[t[0],t[1],1],a=[e[0],e[1],1],n=[r[0],r[1],1],o=[i[0],i[1],1],h=crossProduct(crossProduct(s,a),crossProduct(n,o));return floatZero(h[2])?null:[h[0]/h[2],h[1]/h[2]]}function polarOffset(t,e,r){return[t[0]+Math.cos(e)*r,t[1]-Math.sin(e)*r]}function pointDistance(t,e){return Math.hypot(t[0]-e[0],t[1]-e[1])}function pointEqual(t,e){return floatEqual(t[0],e[0])&&floatEqual(t[1],e[1])}function ZigZagModifier(){}function setPoint(t,e,r,i,s,a,n){var o=r-Math.PI/2,h=r+Math.PI/2,l=e[0]+Math.cos(r)*i*s,p=e[1]-Math.sin(r)*i*s;t.setTripleAt(l,p,l+Math.cos(o)*a,p-Math.sin(o)*a,l+Math.cos(h)*n,p-Math.sin(h)*n,t.length())}function getPerpendicularVector(t,e){var r=[e[0]-t[0],e[1]-t[1]],i=.5*-Math.PI;return[Math.cos(i)*r[0]-Math.sin(i)*r[1],Math.sin(i)*r[0]+Math.cos(i)*r[1]]}function getProjectingAngle(t,e){var r=0===e?t.length()-1:e-1,i=(e+1)%t.length(),s=getPerpendicularVector(t.v[r],t.v[i]);return Math.atan2(0,1)-Math.atan2(s[1],s[0])}function zigZagCorner(t,e,r,i,s,a,n){var o=getProjectingAngle(e,r),h=e.v[r%e._length],l=e.v[0===r?e._length-1:r-1],p=e.v[(r+1)%e._length],f=2===a?Math.sqrt(Math.pow(h[0]-l[0],2)+Math.pow(h[1]-l[1],2)):0,c=2===a?Math.sqrt(Math.pow(h[0]-p[0],2)+Math.pow(h[1]-p[1],2)):0;setPoint(t,e.v[r%e._length],o,n,i,c/(2*(s+1)),f/(2*(s+1)),a)}function zigZagSegment(t,e,r,i,s,a){for(var n=0;n<i;n+=1){var o=(n+1)/(i+1),h=2===s?Math.sqrt(Math.pow(e.points[3][0]-e.points[0][0],2)+Math.pow(e.points[3][1]-e.points[0][1],2)):0,l=e.normalAngle(o);setPoint(t,e.point(o),l,a,r,h/(2*(i+1)),h/(2*(i+1)),s),a=-a}return a}function linearOffset(t,e,r){var i=Math.atan2(e[0]-t[0],e[1]-t[1]);return[polarOffset(t,i,r),polarOffset(e,i,r)]}function offsetSegment(t,e){var r,i,s,a,n,o,h;r=(h=linearOffset(t.points[0],t.points[1],e))[0],i=h[1],s=(h=linearOffset(t.points[1],t.points[2],e))[0],a=h[1],n=(h=linearOffset(t.points[2],t.points[3],e))[0],o=h[1];var l=lineIntersection(r,i,s,a);null===l&&(l=i);var p=lineIntersection(n,o,s,a);return null===p&&(p=n),new PolynomialBezier(r,l,p,o)}function joinLines(t,e,r,i,s){var a=e.points[3],n=r.points[0];if(3===i||pointEqual(a,n))return a;if(2===i){var o=-e.tangentAngle(1),h=-r.tangentAngle(0)+Math.PI,l=lineIntersection(a,polarOffset(a,o+Math.PI/2,100),n,polarOffset(n,o+Math.PI/2,100)),p=l?pointDistance(l,a):pointDistance(a,n)/2,f=polarOffset(a,o,2*p*roundCorner);return t.setXYAt(f[0],f[1],"o",t.length()-1),f=polarOffset(n,h,2*p*roundCorner),t.setTripleAt(n[0],n[1],n[0],n[1],f[0],f[1],t.length()),n}var c=lineIntersection(pointEqual(a,e.points[2])?e.points[0]:e.points[2],a,n,pointEqual(n,r.points[1])?r.points[3]:r.points[1]);return c&&pointDistance(c,a)<s?(t.setTripleAt(c[0],c[1],c[0],c[1],c[0],c[1],t.length()),c):a}function getIntersection(t,e){var r=t.intersections(e);return r.length&&floatEqual(r[0][0],1)&&r.shift(),r.length?r[0]:null}function pruneSegmentIntersection(t,e){var r=t.slice(),i=e.slice(),s=getIntersection(t[t.length-1],e[0]);return s&&(r[t.length-1]=t[t.length-1].split(s[0])[0],i[0]=e[0].split(s[1])[1]),t.length>1&&e.length>1&&(s=getIntersection(t[0],e[e.length-1]))?[[t[0].split(s[0])[0]],[e[e.length-1].split(s[1])[1]]]:[r,i]}function pruneIntersections(t){for(var e,r=1;r<t.length;r+=1)e=pruneSegmentIntersection(t[r-1],t[r]),t[r-1]=e[0],t[r]=e[1];return t.length>1&&(e=pruneSegmentIntersection(t[t.length-1],t[0]),t[t.length-1]=e[0],t[0]=e[1]),t}function offsetSegmentSplit(t,e){var r,i,s,a,n=t.inflectionPoints();if(0===n.length)return[offsetSegment(t,e)];if(1===n.length||floatEqual(n[1],1))return r=(s=t.split(n[0]))[0],i=s[1],[offsetSegment(r,e),offsetSegment(i,e)];r=(s=t.split(n[0]))[0];var o=(n[1]-n[0])/(1-n[0]);return a=(s=s[1].split(o))[0],i=s[1],[offsetSegment(r,e),offsetSegment(a,e),offsetSegment(i,e)]}function OffsetPathModifier(){}function getFontProperties(t){for(var e,r=t.fStyle?t.fStyle.split(" "):[],i="normal",s="normal",a=r.length,n=0;n<a;n+=1)switch(e=r[n].toLowerCase(),e){case"italic":s="italic";break;case"bold":i="700";break;case"black":i="900";break;case"medium":i="500";break;case"regular":case"normal":i="400";break;case"light":case"thin":i="200"}return{style:s,weight:t.fWeight||i}}extendPrototype([ShapeModifier],RepeaterModifier),RepeaterModifier.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.c=PropertyFactory.getProp(t,e.c,0,null,this),this.o=PropertyFactory.getProp(t,e.o,0,null,this),this.tr=TransformPropertyFactory.getTransformProperty(t,e.tr,this),this.so=PropertyFactory.getProp(t,e.tr.so,0,.01,this),this.eo=PropertyFactory.getProp(t,e.tr.eo,0,.01,this),this.data=e,this.dynamicProperties.length||this.getValue(!0),this._isAnimated=!!this.dynamicProperties.length,this.pMatrix=new Matrix,this.rMatrix=new Matrix,this.sMatrix=new Matrix,this.tMatrix=new Matrix,this.matrix=new Matrix},RepeaterModifier.prototype.applyTransforms=function(t,e,r,i,s,a){var n=a?-1:1,o=i.s.v[0]+(1-i.s.v[0])*(1-s),h=i.s.v[1]+(1-i.s.v[1])*(1-s);t.translate(i.p.v[0]*n*s,i.p.v[1]*n*s,i.p.v[2]),e.translate(-i.a.v[0],-i.a.v[1],i.a.v[2]),e.rotate(-i.r.v*n*s),e.translate(i.a.v[0],i.a.v[1],i.a.v[2]),r.translate(-i.a.v[0],-i.a.v[1],i.a.v[2]),r.scale(a?1/o:o,a?1/h:h),r.translate(i.a.v[0],i.a.v[1],i.a.v[2])},RepeaterModifier.prototype.init=function(t,e,r,i){for(this.elem=t,this.arr=e,this.pos=r,this.elemsData=i,this._currentCopies=0,this._elements=[],this._groups=[],this.frameId=-1,this.initDynamicPropertyContainer(t),this.initModifierProperties(t,e[r]);r>0;)r-=1,this._elements.unshift(e[r]);this.dynamicProperties.length?this.k=!0:this.getValue(!0)},RepeaterModifier.prototype.resetElements=function(t){var e,r=t.length;for(e=0;e<r;e+=1)t[e]._processed=!1,"gr"===t[e].ty&&this.resetElements(t[e].it)},RepeaterModifier.prototype.cloneElements=function(t){var e=JSON.parse(JSON.stringify(t));return this.resetElements(e),e},RepeaterModifier.prototype.changeGroupRender=function(t,e){var r,i=t.length;for(r=0;r<i;r+=1)t[r]._render=e,"gr"===t[r].ty&&this.changeGroupRender(t[r].it,e)},RepeaterModifier.prototype.processShapes=function(t){var e,r,i,s,a,n=!1;if(this._mdf||t){var o,h=Math.ceil(this.c.v);if(this._groups.length<h){for(;this._groups.length<h;){var l={it:this.cloneElements(this._elements),ty:"gr"};l.it.push({a:{a:0,ix:1,k:[0,0]},nm:"Transform",o:{a:0,ix:7,k:100},p:{a:0,ix:2,k:[0,0]},r:{a:1,ix:6,k:[{s:0,e:0,t:0},{s:0,e:0,t:1}]},s:{a:0,ix:3,k:[100,100]},sa:{a:0,ix:5,k:0},sk:{a:0,ix:4,k:0},ty:"tr"}),this.arr.splice(0,0,l),this._groups.splice(0,0,l),this._currentCopies+=1}this.elem.reloadShapes(),n=!0}for(a=0,i=0;i<=this._groups.length-1;i+=1){if(o=a<h,this._groups[i]._render=o,this.changeGroupRender(this._groups[i].it,o),!o){var p=this.elemsData[i].it,f=p[p.length-1];0!==f.transform.op.v?(f.transform.op._mdf=!0,f.transform.op.v=0):f.transform.op._mdf=!1}a+=1}this._currentCopies=h;var c=this.o.v,m=c%1,u=c>0?Math.floor(c):Math.ceil(c),d=this.pMatrix.props,y=this.rMatrix.props,g=this.sMatrix.props;this.pMatrix.reset(),this.rMatrix.reset(),this.sMatrix.reset(),this.tMatrix.reset(),this.matrix.reset();var v,b,x=0;if(c>0){for(;x<u;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),x+=1;m&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,m,!1),x+=m)}else if(c<0){for(;x>u;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!0),x-=1;m&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,-m,!0),x-=m)}for(i=1===this.data.m?0:this._currentCopies-1,s=1===this.data.m?1:-1,a=this._currentCopies;a;){if(b=(r=(e=this.elemsData[i].it)[e.length-1].transform.mProps.v.props).length,e[e.length-1].transform.mProps._mdf=!0,e[e.length-1].transform.op._mdf=!0,e[e.length-1].transform.op.v=1===this._currentCopies?this.so.v:this.so.v+(this.eo.v-this.so.v)*(i/(this._currentCopies-1)),0!==x){for((0!==i&&1===s||i!==this._currentCopies-1&&-1===s)&&this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),this.matrix.transform(y[0],y[1],y[2],y[3],y[4],y[5],y[6],y[7],y[8],y[9],y[10],y[11],y[12],y[13],y[14],y[15]),this.matrix.transform(g[0],g[1],g[2],g[3],g[4],g[5],g[6],g[7],g[8],g[9],g[10],g[11],g[12],g[13],g[14],g[15]),this.matrix.transform(d[0],d[1],d[2],d[3],d[4],d[5],d[6],d[7],d[8],d[9],d[10],d[11],d[12],d[13],d[14],d[15]),v=0;v<b;v+=1)r[v]=this.matrix.props[v];this.matrix.reset()}else for(this.matrix.reset(),v=0;v<b;v+=1)r[v]=this.matrix.props[v];x+=1,a-=1,i+=s}}else for(a=this._currentCopies,i=0,s=1;a;)r=(e=this.elemsData[i].it)[e.length-1].transform.mProps.v.props,e[e.length-1].transform.mProps._mdf=!1,e[e.length-1].transform.op._mdf=!1,a-=1,i+=s;return n},RepeaterModifier.prototype.addShape=function(){},extendPrototype([ShapeModifier],RoundCornersModifier),RoundCornersModifier.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.rd=PropertyFactory.getProp(t,e.r,0,null,this),this._isAnimated=!!this.rd.effectsSequence.length},RoundCornersModifier.prototype.processPath=function(t,e){var r=shapePool.newElement();r.c=t.c;var i,s,a,n,o,h,l,p,f,c,m,u,d,y=t._length,g=0;for(i=0;i<y;i+=1)s=t.v[i],n=t.o[i],a=t.i[i],s[0]===n[0]&&s[1]===n[1]&&s[0]===a[0]&&s[1]===a[1]?0!==i&&i!==y-1||t.c?(o=0===i?t.v[y-1]:t.v[i-1],l=(h=Math.sqrt(Math.pow(s[0]-o[0],2)+Math.pow(s[1]-o[1],2)))?Math.min(h/2,e)/h:0,p=u=s[0]+(o[0]-s[0])*l,f=d=s[1]-(s[1]-o[1])*l,c=p-(p-s[0])*roundCorner,m=f-(f-s[1])*roundCorner,r.setTripleAt(p,f,c,m,u,d,g),g+=1,o=i===y-1?t.v[0]:t.v[i+1],l=(h=Math.sqrt(Math.pow(s[0]-o[0],2)+Math.pow(s[1]-o[1],2)))?Math.min(h/2,e)/h:0,p=c=s[0]+(o[0]-s[0])*l,f=m=s[1]+(o[1]-s[1])*l,u=p-(p-s[0])*roundCorner,d=f-(f-s[1])*roundCorner,r.setTripleAt(p,f,c,m,u,d,g),g+=1):(r.setTripleAt(s[0],s[1],n[0],n[1],a[0],a[1],g),g+=1):(r.setTripleAt(t.v[i][0],t.v[i][1],t.o[i][0],t.o[i][1],t.i[i][0],t.i[i][1],g),g+=1);return r},RoundCornersModifier.prototype.processShapes=function(t){var e,r,i,s,a,n,o=this.shapes.length,h=this.rd.v;if(0!==h)for(r=0;r<o;r+=1){if(n=(a=this.shapes[r]).localShapeCollection,a.shape._mdf||this._mdf||t)for(n.releaseShapes(),a.shape._mdf=!0,e=a.shape.paths.shapes,s=a.shape.paths._length,i=0;i<s;i+=1)n.addShape(this.processPath(e[i],h));a.shape.paths=a.localShapeCollection}this.dynamicProperties.length||(this._mdf=!1)},PolynomialBezier.prototype.point=function(t){return[((this.a[0]*t+this.b[0])*t+this.c[0])*t+this.d[0],((this.a[1]*t+this.b[1])*t+this.c[1])*t+this.d[1]]},PolynomialBezier.prototype.derivative=function(t){return[(3*t*this.a[0]+2*this.b[0])*t+this.c[0],(3*t*this.a[1]+2*this.b[1])*t+this.c[1]]},PolynomialBezier.prototype.tangentAngle=function(t){var e=this.derivative(t);return Math.atan2(e[1],e[0])},PolynomialBezier.prototype.normalAngle=function(t){var e=this.derivative(t);return Math.atan2(e[0],e[1])},PolynomialBezier.prototype.inflectionPoints=function(){var t=this.a[1]*this.b[0]-this.a[0]*this.b[1];if(floatZero(t))return[];var e=-.5*(this.a[1]*this.c[0]-this.a[0]*this.c[1])/t,r=e*e-1/3*(this.b[1]*this.c[0]-this.b[0]*this.c[1])/t;if(r<0)return[];var i=Math.sqrt(r);return floatZero(i)?i>0&&i<1?[e]:[]:[e-i,e+i].filter((function(t){return t>0&&t<1}))},PolynomialBezier.prototype.split=function(t){if(t<=0)return[singlePoint(this.points[0]),this];if(t>=1)return[this,singlePoint(this.points[this.points.length-1])];var e=lerpPoint(this.points[0],this.points[1],t),r=lerpPoint(this.points[1],this.points[2],t),i=lerpPoint(this.points[2],this.points[3],t),s=lerpPoint(e,r,t),a=lerpPoint(r,i,t),n=lerpPoint(s,a,t);return[new PolynomialBezier(this.points[0],e,s,n,!0),new PolynomialBezier(n,a,i,this.points[3],!0)]},PolynomialBezier.prototype.bounds=function(){return{x:extrema(this,0),y:extrema(this,1)}},PolynomialBezier.prototype.boundingBox=function(){var t=this.bounds();return{left:t.x.min,right:t.x.max,top:t.y.min,bottom:t.y.max,width:t.x.max-t.x.min,height:t.y.max-t.y.min,cx:(t.x.max+t.x.min)/2,cy:(t.y.max+t.y.min)/2}},PolynomialBezier.prototype.intersections=function(t,e,r){void 0===e&&(e=2),void 0===r&&(r=7);var i=[];return intersectsImpl(intersectData(this,0,1),intersectData(t,0,1),0,e,i,r),i},PolynomialBezier.shapeSegment=function(t,e){var r=(e+1)%t.length();return new PolynomialBezier(t.v[e],t.o[e],t.i[r],t.v[r],!0)},PolynomialBezier.shapeSegmentInverted=function(t,e){var r=(e+1)%t.length();return new PolynomialBezier(t.v[r],t.i[r],t.o[e],t.v[e],!0)},extendPrototype([ShapeModifier],ZigZagModifier),ZigZagModifier.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.amplitude=PropertyFactory.getProp(t,e.s,0,null,this),this.frequency=PropertyFactory.getProp(t,e.r,0,null,this),this.pointsType=PropertyFactory.getProp(t,e.pt,0,null,this),this._isAnimated=0!==this.amplitude.effectsSequence.length||0!==this.frequency.effectsSequence.length||0!==this.pointsType.effectsSequence.length},ZigZagModifier.prototype.processPath=function(t,e,r,i){var s=t._length,a=shapePool.newElement();if(a.c=t.c,t.c||(s-=1),0===s)return a;var n=-1,o=PolynomialBezier.shapeSegment(t,0);zigZagCorner(a,t,0,e,r,i,n);for(var h=0;h<s;h+=1)n=zigZagSegment(a,o,e,r,i,-n),o=h!==s-1||t.c?PolynomialBezier.shapeSegment(t,(h+1)%s):null,zigZagCorner(a,t,h+1,e,r,i,n);return a},ZigZagModifier.prototype.processShapes=function(t){var e,r,i,s,a,n,o=this.shapes.length,h=this.amplitude.v,l=Math.max(0,Math.round(this.frequency.v)),p=this.pointsType.v;if(0!==h)for(r=0;r<o;r+=1){if(n=(a=this.shapes[r]).localShapeCollection,a.shape._mdf||this._mdf||t)for(n.releaseShapes(),a.shape._mdf=!0,e=a.shape.paths.shapes,s=a.shape.paths._length,i=0;i<s;i+=1)n.addShape(this.processPath(e[i],h,l,p));a.shape.paths=a.localShapeCollection}this.dynamicProperties.length||(this._mdf=!1)},extendPrototype([ShapeModifier],OffsetPathModifier),OffsetPathModifier.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.amount=PropertyFactory.getProp(t,e.a,0,null,this),this.miterLimit=PropertyFactory.getProp(t,e.ml,0,null,this),this.lineJoin=e.lj,this._isAnimated=0!==this.amount.effectsSequence.length},OffsetPathModifier.prototype.processPath=function(t,e,r,i){var s=shapePool.newElement();s.c=t.c;var a=t.length();t.c||(a-=1);var n,o,h,l=[];for(n=0;n<a;n+=1)h=PolynomialBezier.shapeSegment(t,n),l.push(offsetSegmentSplit(h,e));if(!t.c)for(n=a-1;n>=0;n-=1)h=PolynomialBezier.shapeSegmentInverted(t,n),l.push(offsetSegmentSplit(h,e));l=pruneIntersections(l);var p=null,f=null;for(n=0;n<l.length;n+=1){var c=l[n];for(f&&(p=joinLines(s,f,c[0],r,i)),f=c[c.length-1],o=0;o<c.length;o+=1)h=c[o],p&&pointEqual(h.points[0],p)?s.setXYAt(h.points[1][0],h.points[1][1],"o",s.length()-1):s.setTripleAt(h.points[0][0],h.points[0][1],h.points[1][0],h.points[1][1],h.points[0][0],h.points[0][1],s.length()),s.setTripleAt(h.points[3][0],h.points[3][1],h.points[3][0],h.points[3][1],h.points[2][0],h.points[2][1],s.length()),p=h.points[3]}return l.length&&joinLines(s,f,l[0][0],r,i),s},OffsetPathModifier.prototype.processShapes=function(t){var e,r,i,s,a,n,o=this.shapes.length,h=this.amount.v,l=this.miterLimit.v,p=this.lineJoin;if(0!==h)for(r=0;r<o;r+=1){if(n=(a=this.shapes[r]).localShapeCollection,a.shape._mdf||this._mdf||t)for(n.releaseShapes(),a.shape._mdf=!0,e=a.shape.paths.shapes,s=a.shape.paths._length,i=0;i<s;i+=1)n.addShape(this.processPath(e[i],h,p,l));a.shape.paths=a.localShapeCollection}this.dynamicProperties.length||(this._mdf=!1)};var FontManager=function(){var t={w:0,size:0,shapes:[],data:{shapes:[]}},e=[];e=e.concat([2304,2305,2306,2307,2362,2363,2364,2364,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2387,2388,2389,2390,2391,2402,2403]);var r=127988,i=["d83cdffb","d83cdffc","d83cdffd","d83cdffe","d83cdfff"];function s(t,e){var r=createTag("span");r.setAttribute("aria-hidden",!0),r.style.fontFamily=e;var i=createTag("span");i.innerText="giItT1WQy@!-/#",r.style.position="absolute",r.style.left="-10000px",r.style.top="-10000px",r.style.fontSize="300px",r.style.fontVariant="normal",r.style.fontStyle="normal",r.style.fontWeight="normal",r.style.letterSpacing="0",r.appendChild(i),document.body.appendChild(r);var s=i.offsetWidth;return i.style.fontFamily=function(t){var e,r=t.split(","),i=r.length,s=[];for(e=0;e<i;e+=1)"sans-serif"!==r[e]&&"monospace"!==r[e]&&s.push(r[e]);return s.join(",")}(t)+", "+e,{node:i,w:s,parent:r}}function a(t,e){var r,i=document.body&&e?"svg":"canvas",s=getFontProperties(t);if("svg"===i){var a=createNS("text");a.style.fontSize="100px",a.setAttribute("font-family",t.fFamily),a.setAttribute("font-style",s.style),a.setAttribute("font-weight",s.weight),a.textContent="1",t.fClass?(a.style.fontFamily="inherit",a.setAttribute("class",t.fClass)):a.style.fontFamily=t.fFamily,e.appendChild(a),r=a}else{var n=new OffscreenCanvas(500,500).getContext("2d");n.font=s.style+" "+s.weight+" 100px "+t.fFamily,r=n}return{measureText:function(t){return"svg"===i?(r.textContent=t,r.getComputedTextLength()):r.measureText(t).width}}}function n(t){var e=0,r=t.charCodeAt(0);if(r>=55296&&r<=56319){var i=t.charCodeAt(1);i>=56320&&i<=57343&&(e=1024*(r-55296)+i-56320+65536)}return e}function o(t){var e=n(t);return e>=127462&&e<=127487}var h=function(){this.fonts=[],this.chars=null,this.typekitLoaded=0,this.isLoaded=!1,this._warned=!1,this.initTime=Date.now(),this.setIsLoadedBinded=this.setIsLoaded.bind(this),this.checkLoadedFontsBinded=this.checkLoadedFonts.bind(this)};return h.isModifier=function(t,e){var r=t.toString(16)+e.toString(16);return-1!==i.indexOf(r)},h.isZeroWidthJoiner=function(t){return 8205===t},h.isFlagEmoji=function(t){return o(t.substr(0,2))&&o(t.substr(2,2))},h.isRegionalCode=o,h.isCombinedCharacter=function(t){return-1!==e.indexOf(t)},h.isRegionalFlag=function(t,e){var i=n(t.substr(e,2));if(i!==r)return!1;var s=0;for(e+=2;s<5;){if((i=n(t.substr(e,2)))<917601||i>917626)return!1;s+=1,e+=2}return 917631===n(t.substr(e,2))},h.isVariationSelector=function(t){return 65039===t},h.BLACK_FLAG_CODE_POINT=r,h.prototype={addChars:function(t){if(t){this.chars||(this.chars=[]);var e,r,i,s=t.length,a=this.chars.length;for(e=0;e<s;e+=1){for(r=0,i=!1;r<a;)this.chars[r].style===t[e].style&&this.chars[r].fFamily===t[e].fFamily&&this.chars[r].ch===t[e].ch&&(i=!0),r+=1;i||(this.chars.push(t[e]),a+=1)}}},addFonts:function(t,e){if(t){if(this.chars)return this.isLoaded=!0,void(this.fonts=t.list);if(!document.body)return this.isLoaded=!0,t.list.forEach((function(t){t.helper=a(t),t.cache={}})),void(this.fonts=t.list);var r,i=t.list,n=i.length,o=n;for(r=0;r<n;r+=1){var h,l,p=!0;if(i[r].loaded=!1,i[r].monoCase=s(i[r].fFamily,"monospace"),i[r].sansCase=s(i[r].fFamily,"sans-serif"),i[r].fPath){if("p"===i[r].fOrigin||3===i[r].origin){if((h=document.querySelectorAll('style[f-forigin="p"][f-family="'+i[r].fFamily+'"], style[f-origin="3"][f-family="'+i[r].fFamily+'"]')).length>0&&(p=!1),p){var f=createTag("style");f.setAttribute("f-forigin",i[r].fOrigin),f.setAttribute("f-origin",i[r].origin),f.setAttribute("f-family",i[r].fFamily),f.type="text/css",f.innerText="@font-face {font-family: "+i[r].fFamily+"; font-style: normal; src: url('"+i[r].fPath+"');}",e.appendChild(f)}}else if("g"===i[r].fOrigin||1===i[r].origin){for(h=document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'),l=0;l<h.length;l+=1)-1!==h[l].href.indexOf(i[r].fPath)&&(p=!1);if(p){var c=createTag("link");c.setAttribute("f-forigin",i[r].fOrigin),c.setAttribute("f-origin",i[r].origin),c.type="text/css",c.rel="stylesheet",c.href=i[r].fPath,document.body.appendChild(c)}}else if("t"===i[r].fOrigin||2===i[r].origin){for(h=document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'),l=0;l<h.length;l+=1)i[r].fPath===h[l].src&&(p=!1);if(p){var m=createTag("link");m.setAttribute("f-forigin",i[r].fOrigin),m.setAttribute("f-origin",i[r].origin),m.setAttribute("rel","stylesheet"),m.setAttribute("href",i[r].fPath),e.appendChild(m)}}}else i[r].loaded=!0,o-=1;i[r].helper=a(i[r],e),i[r].cache={},this.fonts.push(i[r])}0===o?this.isLoaded=!0:setTimeout(this.checkLoadedFonts.bind(this),100)}else this.isLoaded=!0},getCharData:function(e,r,i){for(var s=0,a=this.chars.length;s<a;){if(this.chars[s].ch===e&&this.chars[s].style===r&&this.chars[s].fFamily===i)return this.chars[s];s+=1}return("string"==typeof e&&13!==e.charCodeAt(0)||!e)&&console&&console.warn&&!this._warned&&(this._warned=!0),t},getFontByName:function(t){for(var e=0,r=this.fonts.length;e<r;){if(this.fonts[e].fName===t)return this.fonts[e];e+=1}return this.fonts[0]},measureText:function(t,e,r){var i=this.getFontByName(e),s=t;if(!i.cache[s]){var a=i.helper;if(" "===t){var n=a.measureText("|"+t+"|"),o=a.measureText("||");i.cache[s]=(n-o)/100}else i.cache[s]=a.measureText(t)/100}return i.cache[s]*r},checkLoadedFonts:function(){var t,e,r,i=this.fonts.length,s=i;for(t=0;t<i;t+=1)this.fonts[t].loaded?s-=1:"n"===this.fonts[t].fOrigin||0===this.fonts[t].origin?this.fonts[t].loaded=!0:(e=this.fonts[t].monoCase.node,r=this.fonts[t].monoCase.w,e.offsetWidth!==r?(s-=1,this.fonts[t].loaded=!0):(e=this.fonts[t].sansCase.node,r=this.fonts[t].sansCase.w,e.offsetWidth!==r&&(s-=1,this.fonts[t].loaded=!0)),this.fonts[t].loaded&&(this.fonts[t].sansCase.parent.parentNode.removeChild(this.fonts[t].sansCase.parent),this.fonts[t].monoCase.parent.parentNode.removeChild(this.fonts[t].monoCase.parent)));0!==s&&Date.now()-this.initTime<5e3?setTimeout(this.checkLoadedFontsBinded,20):setTimeout(this.setIsLoadedBinded,10)},setIsLoaded:function(){this.isLoaded=!0}},h}();function SlotManager(t){this.animationData=t}function slotFactory(t){return new SlotManager(t)}function RenderableElement(){}SlotManager.prototype.getProp=function(t){return this.animationData.slots&&this.animationData.slots[t.sid]?Object.assign(t,this.animationData.slots[t.sid].p):t},RenderableElement.prototype={initRenderable:function(){this.isInRange=!1,this.hidden=!1,this.isTransparent=!1,this.renderableComponents=[]},addRenderableComponent:function(t){-1===this.renderableComponents.indexOf(t)&&this.renderableComponents.push(t)},removeRenderableComponent:function(t){-1!==this.renderableComponents.indexOf(t)&&this.renderableComponents.splice(this.renderableComponents.indexOf(t),1)},prepareRenderableFrame:function(t){this.checkLayerLimits(t)},checkTransparency:function(){this.finalTransform.mProp.o.v<=0?!this.isTransparent&&this.globalData.renderConfig.hideOnTransparent&&(this.isTransparent=!0,this.hide()):this.isTransparent&&(this.isTransparent=!1,this.show())},checkLayerLimits:function(t){this.data.ip-this.data.st<=t&&this.data.op-this.data.st>t?!0!==this.isInRange&&(this.globalData._mdf=!0,this._mdf=!0,this.isInRange=!0,this.show()):!1!==this.isInRange&&(this.globalData._mdf=!0,this.isInRange=!1,this.hide())},renderRenderable:function(){var t,e=this.renderableComponents.length;for(t=0;t<e;t+=1)this.renderableComponents[t].renderFrame(this._isFirstFrame)},sourceRectAtTime:function(){return{top:0,left:0,width:100,height:100}},getLayerSize:function(){return 5===this.data.ty?{w:this.data.textData.width,h:this.data.textData.height}:{w:this.data.width,h:this.data.height}}};var getBlendMode=function(){var t={0:"source-over",1:"multiply",2:"screen",3:"overlay",4:"darken",5:"lighten",6:"color-dodge",7:"color-burn",8:"hard-light",9:"soft-light",10:"difference",11:"exclusion",12:"hue",13:"saturation",14:"color",15:"luminosity"};return function(e){return t[e]||""}}();function SliderEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,0,0,r)}function AngleEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,0,0,r)}function ColorEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,1,0,r)}function PointEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,1,0,r)}function LayerIndexEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,0,0,r)}function MaskIndexEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,0,0,r)}function CheckboxEffect(t,e,r){this.p=PropertyFactory.getProp(e,t.v,0,0,r)}function NoValueEffect(){this.p={}}function EffectsManager(t,e){var r=t.ef||[];this.effectElements=[];var i,s,a=r.length;for(i=0;i<a;i+=1)s=new GroupEffect(r[i],e),this.effectElements.push(s)}function GroupEffect(t,e){this.init(t,e)}function BaseElement(){}function FrameElement(){}function FootageElement(t,e,r){this.initFrame(),this.initRenderable(),this.assetData=e.getAssetData(t.refId),this.footageData=e.imageLoader.getAsset(this.assetData),this.initBaseData(t,e,r)}function AudioElement(t,e,r){this.initFrame(),this.initRenderable(),this.assetData=e.getAssetData(t.refId),this.initBaseData(t,e,r),this._isPlaying=!1,this._canPlay=!1;var i=this.globalData.getAssetsPath(this.assetData);this.audio=this.globalData.audioController.createAudio(i),this._currentTime=0,this.globalData.audioController.addAudio(this),this._volumeMultiplier=1,this._volume=1,this._previousVolume=null,this.tm=t.tm?PropertyFactory.getProp(this,t.tm,0,e.frameRate,this):{_placeholder:!0},this.lv=PropertyFactory.getProp(this,t.au&&t.au.lv?t.au.lv:{k:[100]},1,.01,this)}function BaseRenderer(){}extendPrototype([DynamicPropertyContainer],GroupEffect),GroupEffect.prototype.getValue=GroupEffect.prototype.iterateDynamicProperties,GroupEffect.prototype.init=function(t,e){this.data=t,this.effectElements=[],this.initDynamicPropertyContainer(e);var r,i,s=this.data.ef.length,a=this.data.ef;for(r=0;r<s;r+=1){switch(i=null,a[r].ty){case 0:i=new SliderEffect(a[r],e,this);break;case 1:i=new AngleEffect(a[r],e,this);break;case 2:i=new ColorEffect(a[r],e,this);break;case 3:i=new PointEffect(a[r],e,this);break;case 4:case 7:i=new CheckboxEffect(a[r],e,this);break;case 10:i=new LayerIndexEffect(a[r],e,this);break;case 11:i=new MaskIndexEffect(a[r],e,this);break;case 5:i=new EffectsManager(a[r],e,this);break;default:i=new NoValueEffect(a[r],e,this)}i&&this.effectElements.push(i)}},BaseElement.prototype={checkMasks:function(){if(!this.data.hasMask)return!1;for(var t=0,e=this.data.masksProperties.length;t<e;){if("n"!==this.data.masksProperties[t].mode&&!1!==this.data.masksProperties[t].cl)return!0;t+=1}return!1},initExpressions:function(){var t=getExpressionInterfaces();if(t){var e=t("layer"),r=t("effects"),i=t("shape"),s=t("text"),a=t("comp");this.layerInterface=e(this),this.data.hasMask&&this.maskManager&&this.layerInterface.registerMaskInterface(this.maskManager);var n=r.createEffectsInterface(this,this.layerInterface);this.layerInterface.registerEffectsInterface(n),0===this.data.ty||this.data.xt?this.compInterface=a(this):4===this.data.ty?(this.layerInterface.shapeInterface=i(this.shapesData,this.itemsData,this.layerInterface),this.layerInterface.content=this.layerInterface.shapeInterface):5===this.data.ty&&(this.layerInterface.textInterface=s(this),this.layerInterface.text=this.layerInterface.textInterface)}},setBlendMode:function(){var t=getBlendMode(this.data.bm);(this.baseElement||this.layerElement).style["mix-blend-mode"]=t},initBaseData:function(t,e,r){this.globalData=e,this.comp=r,this.data=t,this.layerId=createElementID(),this.data.sr||(this.data.sr=1),this.effectsManager=new EffectsManager(this.data,this,this.dynamicProperties)},getType:function(){return this.type},sourceRectAtTime:function(){}},FrameElement.prototype={initFrame:function(){this._isFirstFrame=!1,this.dynamicProperties=[],this._mdf=!1},prepareProperties:function(t,e){var r,i=this.dynamicProperties.length;for(r=0;r<i;r+=1)(e||this._isParent&&"transform"===this.dynamicProperties[r].propType)&&(this.dynamicProperties[r].getValue(),this.dynamicProperties[r]._mdf&&(this.globalData._mdf=!0,this._mdf=!0))},addDynamicProperty:function(t){-1===this.dynamicProperties.indexOf(t)&&this.dynamicProperties.push(t)}},FootageElement.prototype.prepareFrame=function(){},extendPrototype([RenderableElement,BaseElement,FrameElement],FootageElement),FootageElement.prototype.getBaseElement=function(){return null},FootageElement.prototype.renderFrame=function(){},FootageElement.prototype.destroy=function(){},FootageElement.prototype.initExpressions=function(){var t=getExpressionInterfaces();if(t){var e=t("footage");this.layerInterface=e(this)}},FootageElement.prototype.getFootageData=function(){return this.footageData},AudioElement.prototype.prepareFrame=function(t){if(this.prepareRenderableFrame(t,!0),this.prepareProperties(t,!0),this.tm._placeholder)this._currentTime=t/this.data.sr;else{var e=this.tm.v;this._currentTime=e}this._volume=this.lv.v[0];var r=this._volume*this._volumeMultiplier;this._previousVolume!==r&&(this._previousVolume=r,this.audio.volume(r))},extendPrototype([RenderableElement,BaseElement,FrameElement],AudioElement),AudioElement.prototype.renderFrame=function(){this.isInRange&&this._canPlay&&(this._isPlaying?(!this.audio.playing()||Math.abs(this._currentTime/this.globalData.frameRate-this.audio.seek())>.1)&&this.audio.seek(this._currentTime/this.globalData.frameRate):(this.audio.play(),this.audio.seek(this._currentTime/this.globalData.frameRate),this._isPlaying=!0))},AudioElement.prototype.show=function(){},AudioElement.prototype.hide=function(){this.audio.pause(),this._isPlaying=!1},AudioElement.prototype.pause=function(){this.audio.pause(),this._isPlaying=!1,this._canPlay=!1},AudioElement.prototype.resume=function(){this._canPlay=!0},AudioElement.prototype.setRate=function(t){this.audio.rate(t)},AudioElement.prototype.volume=function(t){this._volumeMultiplier=t,this._previousVolume=t*this._volume,this.audio.volume(this._previousVolume)},AudioElement.prototype.getBaseElement=function(){return null},AudioElement.prototype.destroy=function(){},AudioElement.prototype.sourceRectAtTime=function(){},AudioElement.prototype.initExpressions=function(){},BaseRenderer.prototype.checkLayers=function(t){var e,r,i=this.layers.length;for(this.completeLayers=!0,e=i-1;e>=0;e-=1)this.elements[e]||(r=this.layers[e]).ip-r.st<=t-this.layers[e].st&&r.op-r.st>t-this.layers[e].st&&this.buildItem(e),this.completeLayers=!!this.elements[e]&&this.completeLayers;this.checkPendingElements()},BaseRenderer.prototype.createItem=function(t){switch(t.ty){case 2:return this.createImage(t);case 0:return this.createComp(t);case 1:return this.createSolid(t);case 3:return this.createNull(t);case 4:return this.createShape(t);case 5:return this.createText(t);case 6:return this.createAudio(t);case 13:return this.createCamera(t);case 15:return this.createFootage(t);default:return this.createNull(t)}},BaseRenderer.prototype.createCamera=function(){throw new Error("You're using a 3d camera. Try the html renderer.")},BaseRenderer.prototype.createAudio=function(t){return new AudioElement(t,this.globalData,this)},BaseRenderer.prototype.createFootage=function(t){return new FootageElement(t,this.globalData,this)},BaseRenderer.prototype.buildAllItems=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)this.buildItem(t);this.checkPendingElements()},BaseRenderer.prototype.includeLayers=function(t){this.completeLayers=!1;var e,r,i=t.length,s=this.layers.length;for(e=0;e<i;e+=1)for(r=0;r<s;){if(this.layers[r].id===t[e].id){this.layers[r]=t[e];break}r+=1}},BaseRenderer.prototype.setProjectInterface=function(t){this.globalData.projectInterface=t},BaseRenderer.prototype.initItems=function(){this.globalData.progressiveLoad||this.buildAllItems()},BaseRenderer.prototype.buildElementParenting=function(t,e,r){for(var i=this.elements,s=this.layers,a=0,n=s.length;a<n;)s[a].ind==e&&(i[a]&&!0!==i[a]?(r.push(i[a]),i[a].setAsParent(),void 0!==s[a].parent?this.buildElementParenting(t,s[a].parent,r):t.setHierarchy(r)):(this.buildItem(a),this.addPendingElement(t))),a+=1},BaseRenderer.prototype.addPendingElement=function(t){this.pendingElements.push(t)},BaseRenderer.prototype.searchExtraCompositions=function(t){var e,r=t.length;for(e=0;e<r;e+=1)if(t[e].xt){var i=this.createComp(t[e]);i.initExpressions(),this.globalData.projectInterface.registerComposition(i)}},BaseRenderer.prototype.getElementById=function(t){var e,r=this.elements.length;for(e=0;e<r;e+=1)if(this.elements[e].data.ind===t)return this.elements[e];return null},BaseRenderer.prototype.getElementByPath=function(t){var e,r=t.shift();if("number"==typeof r)e=this.elements[r];else{var i,s=this.elements.length;for(i=0;i<s;i+=1)if(this.elements[i].data.nm===r){e=this.elements[i];break}}return 0===t.length?e:e.getElementByPath(t)},BaseRenderer.prototype.setupGlobalData=function(t,e){this.globalData.fontManager=new FontManager,this.globalData.slotManager=slotFactory(t),this.globalData.fontManager.addChars(t.chars),this.globalData.fontManager.addFonts(t.fonts,e),this.globalData.getAssetData=this.animationItem.getAssetData.bind(this.animationItem),this.globalData.getAssetsPath=this.animationItem.getAssetsPath.bind(this.animationItem),this.globalData.imageLoader=this.animationItem.imagePreloader,this.globalData.audioController=this.animationItem.audioController,this.globalData.frameId=0,this.globalData.frameRate=t.fr,this.globalData.nm=t.nm,this.globalData.compSize={w:t.w,h:t.h}};var effectTypes={TRANSFORM_EFFECT:"transformEFfect"};function TransformElement(){}function MaskElement(t,e,r){this.data=t,this.element=e,this.globalData=r,this.storedData=[],this.masksProperties=this.data.masksProperties||[],this.maskElement=null;var i,s=this.globalData.defs,a=this.masksProperties?this.masksProperties.length:0;this.viewData=createSizedArray(a),this.solidPath="";var n,o,h,l,p,f,c,m=this.masksProperties,u=0,d=[],y=createElementID(),g="clipPath",v="clip-path";for(i=0;i<a;i+=1)if(("a"!==m[i].mode&&"n"!==m[i].mode||m[i].inv||100!==m[i].o.k||m[i].o.x)&&(g="mask",v="mask"),"s"!==m[i].mode&&"i"!==m[i].mode||0!==u?l=null:((l=createNS("rect")).setAttribute("fill","#ffffff"),l.setAttribute("width",this.element.comp.data.w||0),l.setAttribute("height",this.element.comp.data.h||0),d.push(l)),n=createNS("path"),"n"===m[i].mode)this.viewData[i]={op:PropertyFactory.getProp(this.element,m[i].o,0,.01,this.element),prop:ShapePropertyFactory.getShapeProp(this.element,m[i],3),elem:n,lastPath:""},s.appendChild(n);else{var b;if(u+=1,n.setAttribute("fill","s"===m[i].mode?"#000000":"#ffffff"),n.setAttribute("clip-rule","nonzero"),0!==m[i].x.k?(g="mask",v="mask",c=PropertyFactory.getProp(this.element,m[i].x,0,null,this.element),b=createElementID(),(p=createNS("filter")).setAttribute("id",b),(f=createNS("feMorphology")).setAttribute("operator","erode"),f.setAttribute("in","SourceGraphic"),f.setAttribute("radius","0"),p.appendChild(f),s.appendChild(p),n.setAttribute("stroke","s"===m[i].mode?"#000000":"#ffffff")):(f=null,c=null),this.storedData[i]={elem:n,x:c,expan:f,lastPath:"",lastOperator:"",filterId:b,lastRadius:0},"i"===m[i].mode){h=d.length;var x=createNS("g");for(o=0;o<h;o+=1)x.appendChild(d[o]);var P=createNS("mask");P.setAttribute("mask-type","alpha"),P.setAttribute("id",y+"_"+u),P.appendChild(n),s.appendChild(P),x.setAttribute("mask","url("+getLocationHref()+"#"+y+"_"+u+")"),d.length=0,d.push(x)}else d.push(n);m[i].inv&&!this.solidPath&&(this.solidPath=this.createLayerSolidPath()),this.viewData[i]={elem:n,lastPath:"",op:PropertyFactory.getProp(this.element,m[i].o,0,.01,this.element),prop:ShapePropertyFactory.getShapeProp(this.element,m[i],3),invRect:l},this.viewData[i].prop.k||this.drawPath(m[i],this.viewData[i].prop.v,this.viewData[i])}for(this.maskElement=createNS(g),a=d.length,i=0;i<a;i+=1)this.maskElement.appendChild(d[i]);u>0&&(this.maskElement.setAttribute("id",y),this.element.maskedElement.setAttribute(v,"url("+getLocationHref()+"#"+y+")"),s.appendChild(this.maskElement)),this.viewData.length&&this.element.addRenderableComponent(this)}TransformElement.prototype={initTransform:function(){var t=new Matrix;this.finalTransform={mProp:this.data.ks?TransformPropertyFactory.getTransformProperty(this,this.data.ks,this):{o:0},_matMdf:!1,_localMatMdf:!1,_opMdf:!1,mat:t,localMat:t,localOpacity:1},this.data.ao&&(this.finalTransform.mProp.autoOriented=!0),this.data.ty},renderTransform:function(){if(this.finalTransform._opMdf=this.finalTransform.mProp.o._mdf||this._isFirstFrame,this.finalTransform._matMdf=this.finalTransform.mProp._mdf||this._isFirstFrame,this.hierarchy){var t,e=this.finalTransform.mat,r=0,i=this.hierarchy.length;if(!this.finalTransform._matMdf)for(;r<i;){if(this.hierarchy[r].finalTransform.mProp._mdf){this.finalTransform._matMdf=!0;break}r+=1}if(this.finalTransform._matMdf)for(t=this.finalTransform.mProp.v.props,e.cloneFromProps(t),r=0;r<i;r+=1)e.multiply(this.hierarchy[r].finalTransform.mProp.v)}this.finalTransform._matMdf&&(this.finalTransform._localMatMdf=this.finalTransform._matMdf),this.finalTransform._opMdf&&(this.finalTransform.localOpacity=this.finalTransform.mProp.o.v)},renderLocalTransform:function(){if(this.localTransforms){var t=0,e=this.localTransforms.length;if(this.finalTransform._localMatMdf=this.finalTransform._matMdf,!this.finalTransform._localMatMdf||!this.finalTransform._opMdf)for(;t<e;)this.localTransforms[t]._mdf&&(this.finalTransform._localMatMdf=!0),this.localTransforms[t]._opMdf&&!this.finalTransform._opMdf&&(this.finalTransform.localOpacity=this.finalTransform.mProp.o.v,this.finalTransform._opMdf=!0),t+=1;if(this.finalTransform._localMatMdf){var r=this.finalTransform.localMat;for(this.localTransforms[0].matrix.clone(r),t=1;t<e;t+=1){var i=this.localTransforms[t].matrix;r.multiply(i)}r.multiply(this.finalTransform.mat)}if(this.finalTransform._opMdf){var s=this.finalTransform.localOpacity;for(t=0;t<e;t+=1)s*=.01*this.localTransforms[t].opacity;this.finalTransform.localOpacity=s}}},searchEffectTransforms:function(){if(this.renderableEffectsManager){var t=this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);if(t.length){this.localTransforms=[],this.finalTransform.localMat=new Matrix;var e=0,r=t.length;for(e=0;e<r;e+=1)this.localTransforms.push(t[e])}}},globalToLocal:function(t){var e=[];e.push(this.finalTransform);for(var r=!0,i=this.comp;r;)i.finalTransform?(i.data.hasMask&&e.splice(0,0,i.finalTransform),i=i.comp):r=!1;var s,a,n=e.length;for(s=0;s<n;s+=1)a=e[s].mat.applyToPointArray(0,0,0),t=[t[0]-a[0],t[1]-a[1],0];return t},mHelper:new Matrix},MaskElement.prototype.getMaskProperty=function(t){return this.viewData[t].prop},MaskElement.prototype.renderFrame=function(t){var e,r=this.element.finalTransform.mat,i=this.masksProperties.length;for(e=0;e<i;e+=1)if((this.viewData[e].prop._mdf||t)&&this.drawPath(this.masksProperties[e],this.viewData[e].prop.v,this.viewData[e]),(this.viewData[e].op._mdf||t)&&this.viewData[e].elem.setAttribute("fill-opacity",this.viewData[e].op.v),"n"!==this.masksProperties[e].mode&&(this.viewData[e].invRect&&(this.element.finalTransform.mProp._mdf||t)&&this.viewData[e].invRect.setAttribute("transform",r.getInverseMatrix().to2dCSS()),this.storedData[e].x&&(this.storedData[e].x._mdf||t))){var s=this.storedData[e].expan;this.storedData[e].x.v<0?("erode"!==this.storedData[e].lastOperator&&(this.storedData[e].lastOperator="erode",this.storedData[e].elem.setAttribute("filter","url("+getLocationHref()+"#"+this.storedData[e].filterId+")")),s.setAttribute("radius",-this.storedData[e].x.v)):("dilate"!==this.storedData[e].lastOperator&&(this.storedData[e].lastOperator="dilate",this.storedData[e].elem.setAttribute("filter",null)),this.storedData[e].elem.setAttribute("stroke-width",2*this.storedData[e].x.v))}},MaskElement.prototype.getMaskelement=function(){return this.maskElement},MaskElement.prototype.createLayerSolidPath=function(){var t="M0,0 ";return t+=" h"+this.globalData.compSize.w,t+=" v"+this.globalData.compSize.h,t+=" h-"+this.globalData.compSize.w,t+=" v-"+this.globalData.compSize.h+" "},MaskElement.prototype.drawPath=function(t,e,r){var i,s,a=" M"+e.v[0][0]+","+e.v[0][1];for(s=e._length,i=1;i<s;i+=1)a+=" C"+e.o[i-1][0]+","+e.o[i-1][1]+" "+e.i[i][0]+","+e.i[i][1]+" "+e.v[i][0]+","+e.v[i][1];if(e.c&&s>1&&(a+=" C"+e.o[i-1][0]+","+e.o[i-1][1]+" "+e.i[0][0]+","+e.i[0][1]+" "+e.v[0][0]+","+e.v[0][1]),r.lastPath!==a){var n="";r.elem&&(e.c&&(n=t.inv?this.solidPath+a:a),r.elem.setAttribute("d",n)),r.lastPath=a}},MaskElement.prototype.destroy=function(){this.element=null,this.globalData=null,this.maskElement=null,this.data=null,this.masksProperties=null};var filtersFactory=function(){var t={};return t.createFilter=function(t,e){var r=createNS("filter");return r.setAttribute("id",t),!0!==e&&(r.setAttribute("filterUnits","objectBoundingBox"),r.setAttribute("x","0%"),r.setAttribute("y","0%"),r.setAttribute("width","100%"),r.setAttribute("height","100%")),r},t.createAlphaToLuminanceFilter=function(){var t=createNS("feColorMatrix");return t.setAttribute("type","matrix"),t.setAttribute("color-interpolation-filters","sRGB"),t.setAttribute("values","0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"),t},t}(),featureSupport=function(){var t={maskType:!0,svgLumaHidden:!0,offscreenCanvas:"undefined"!=typeof OffscreenCanvas};return(/MSIE 10/i.test(navigator.userAgent)||/MSIE 9/i.test(navigator.userAgent)||/rv:11.0/i.test(navigator.userAgent)||/Edge\/\d./i.test(navigator.userAgent))&&(t.maskType=!1),/firefox/i.test(navigator.userAgent)&&(t.svgLumaHidden=!1),t}(),registeredEffects$1={},idPrefix="filter_result_";function SVGEffects(t){var e,r,i="SourceGraphic",s=t.data.ef?t.data.ef.length:0,a=createElementID(),n=filtersFactory.createFilter(a,!0),o=0;for(this.filters=[],e=0;e<s;e+=1){r=null;var h=t.data.ef[e].ty;if(registeredEffects$1[h])r=new(0,registeredEffects$1[h].effect)(n,t.effectsManager.effectElements[e],t,idPrefix+o,i),i=idPrefix+o,registeredEffects$1[h].countsAsEffect&&(o+=1);r&&this.filters.push(r)}o&&(t.globalData.defs.appendChild(n),t.layerElement.setAttribute("filter","url("+getLocationHref()+"#"+a+")")),this.filters.length&&t.addRenderableComponent(this)}function registerEffect$1(t,e,r){registeredEffects$1[t]={effect:e,countsAsEffect:r}}function SVGBaseElement(){}function HierarchyElement(){}function RenderableDOMElement(){}function IImageElement(t,e,r){this.assetData=e.getAssetData(t.refId),this.assetData&&this.assetData.sid&&(this.assetData=e.slotManager.getProp(this.assetData)),this.initElement(t,e,r),this.sourceRect={top:0,left:0,width:this.assetData.w,height:this.assetData.h}}function ProcessedElement(t,e){this.elem=t,this.pos=e}function IShapeElement(){}SVGEffects.prototype.renderFrame=function(t){var e,r=this.filters.length;for(e=0;e<r;e+=1)this.filters[e].renderFrame(t)},SVGEffects.prototype.getEffects=function(t){var e,r=this.filters.length,i=[];for(e=0;e<r;e+=1)this.filters[e].type===t&&i.push(this.filters[e]);return i},SVGBaseElement.prototype={initRendererElement:function(){this.layerElement=createNS("g")},createContainerElements:function(){this.matteElement=createNS("g"),this.transformedElement=this.layerElement,this.maskedElement=this.layerElement,this._sizeChanged=!1;var t=null;if(this.data.td){this.matteMasks={};var e=createNS("g");e.setAttribute("id",this.layerId),e.appendChild(this.layerElement),t=e,this.globalData.defs.appendChild(e)}else this.data.tt?(this.matteElement.appendChild(this.layerElement),t=this.matteElement,this.baseElement=this.matteElement):this.baseElement=this.layerElement;if(this.data.ln&&this.layerElement.setAttribute("id",this.data.ln),this.data.cl&&this.layerElement.setAttribute("class",this.data.cl),0===this.data.ty&&!this.data.hd){var r=createNS("clipPath"),i=createNS("path");i.setAttribute("d","M0,0 L"+this.data.w+",0 L"+this.data.w+","+this.data.h+" L0,"+this.data.h+"z");var s=createElementID();if(r.setAttribute("id",s),r.appendChild(i),this.globalData.defs.appendChild(r),this.checkMasks()){var a=createNS("g");a.setAttribute("clip-path","url("+getLocationHref()+"#"+s+")"),a.appendChild(this.layerElement),this.transformedElement=a,t?t.appendChild(this.transformedElement):this.baseElement=this.transformedElement}else this.layerElement.setAttribute("clip-path","url("+getLocationHref()+"#"+s+")")}0!==this.data.bm&&this.setBlendMode()},renderElement:function(){this.finalTransform._localMatMdf&&this.transformedElement.setAttribute("transform",this.finalTransform.localMat.to2dCSS()),this.finalTransform._opMdf&&this.transformedElement.setAttribute("opacity",this.finalTransform.localOpacity)},destroyBaseElement:function(){this.layerElement=null,this.matteElement=null,this.maskManager.destroy()},getBaseElement:function(){return this.data.hd?null:this.baseElement},createRenderableComponents:function(){this.maskManager=new MaskElement(this.data,this,this.globalData),this.renderableEffectsManager=new SVGEffects(this),this.searchEffectTransforms()},getMatte:function(t){if(this.matteMasks||(this.matteMasks={}),!this.matteMasks[t]){var e,r,i,s,a=this.layerId+"_"+t;if(1===t||3===t){var n=createNS("mask");n.setAttribute("id",a),n.setAttribute("mask-type",3===t?"luminance":"alpha"),(i=createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink","href","#"+this.layerId),n.appendChild(i),this.globalData.defs.appendChild(n),!featureSupport.maskType&&1===t&&(n.setAttribute("mask-type","luminance"),e=createElementID(),r=filtersFactory.createFilter(e),this.globalData.defs.appendChild(r),r.appendChild(filtersFactory.createAlphaToLuminanceFilter()),(s=createNS("g")).appendChild(i),n.appendChild(s),s.setAttribute("filter","url("+getLocationHref()+"#"+e+")"))}else if(2===t){var o=createNS("mask");o.setAttribute("id",a),o.setAttribute("mask-type","alpha");var h=createNS("g");o.appendChild(h),e=createElementID(),r=filtersFactory.createFilter(e);var l=createNS("feComponentTransfer");l.setAttribute("in","SourceGraphic"),r.appendChild(l);var p=createNS("feFuncA");p.setAttribute("type","table"),p.setAttribute("tableValues","1.0 0.0"),l.appendChild(p),this.globalData.defs.appendChild(r);var f=createNS("rect");f.setAttribute("width",this.comp.data.w),f.setAttribute("height",this.comp.data.h),f.setAttribute("x","0"),f.setAttribute("y","0"),f.setAttribute("fill","#ffffff"),f.setAttribute("opacity","0"),h.setAttribute("filter","url("+getLocationHref()+"#"+e+")"),h.appendChild(f),(i=createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink","href","#"+this.layerId),h.appendChild(i),featureSupport.maskType||(o.setAttribute("mask-type","luminance"),r.appendChild(filtersFactory.createAlphaToLuminanceFilter()),s=createNS("g"),h.appendChild(f),s.appendChild(this.layerElement),h.appendChild(s)),this.globalData.defs.appendChild(o)}this.matteMasks[t]=a}return this.matteMasks[t]},setMatte:function(t){this.matteElement&&this.matteElement.setAttribute("mask","url("+getLocationHref()+"#"+t+")")}},HierarchyElement.prototype={initHierarchy:function(){this.hierarchy=[],this._isParent=!1,this.checkParenting()},setHierarchy:function(t){this.hierarchy=t},setAsParent:function(){this._isParent=!0},checkParenting:function(){void 0!==this.data.parent&&this.comp.buildElementParenting(this,this.data.parent,[])}},extendPrototype([RenderableElement,createProxyFunction({initElement:function(t,e,r){this.initFrame(),this.initBaseData(t,e,r),this.initTransform(t,e,r),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide()},hide:function(){this.hidden||this.isInRange&&!this.isTransparent||((this.baseElement||this.layerElement).style.display="none",this.hidden=!0)},show:function(){this.isInRange&&!this.isTransparent&&(this.data.hd||((this.baseElement||this.layerElement).style.display="block"),this.hidden=!1,this._isFirstFrame=!0)},renderFrame:function(){this.data.hd||this.hidden||(this.renderTransform(),this.renderRenderable(),this.renderLocalTransform(),this.renderElement(),this.renderInnerContent(),this._isFirstFrame&&(this._isFirstFrame=!1))},renderInnerContent:function(){},prepareFrame:function(t){this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange),this.checkTransparency()},destroy:function(){this.innerElem=null,this.destroyBaseElement()}})],RenderableDOMElement),extendPrototype([BaseElement,TransformElement,SVGBaseElement,HierarchyElement,FrameElement,RenderableDOMElement],IImageElement),IImageElement.prototype.createContent=function(){var t=this.globalData.getAssetsPath(this.assetData);this.innerElem=createNS("image"),this.innerElem.setAttribute("width",this.assetData.w+"px"),this.innerElem.setAttribute("height",this.assetData.h+"px"),this.innerElem.setAttribute("preserveAspectRatio",this.assetData.pr||this.globalData.renderConfig.imagePreserveAspectRatio),this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink","href",t),this.layerElement.appendChild(this.innerElem)},IImageElement.prototype.sourceRectAtTime=function(){return this.sourceRect},IShapeElement.prototype={addShapeToModifiers:function(t){var e,r=this.shapeModifiers.length;for(e=0;e<r;e+=1)this.shapeModifiers[e].addShape(t)},isShapeInAnimatedModifiers:function(t){for(var e=this.shapeModifiers.length;0<e;)if(this.shapeModifiers[0].isAnimatedWithShape(t))return!0;return!1},renderModifiers:function(){if(this.shapeModifiers.length){var t,e=this.shapes.length;for(t=0;t<e;t+=1)this.shapes[t].sh.reset();for(t=(e=this.shapeModifiers.length)-1;t>=0&&!this.shapeModifiers[t].processShapes(this._isFirstFrame);t-=1);}},searchProcessedElement:function(t){for(var e=this.processedElements,r=0,i=e.length;r<i;){if(e[r].elem===t)return e[r].pos;r+=1}return 0},addProcessedElement:function(t,e){for(var r=this.processedElements,i=r.length;i;)if(r[i-=1].elem===t)return void(r[i].pos=e);r.push(new ProcessedElement(t,e))},prepareFrame:function(t){this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange)}};var lineCapEnum={1:"butt",2:"round",3:"square"},lineJoinEnum={1:"miter",2:"round",3:"bevel"};function SVGShapeData(t,e,r){this.caches=[],this.styles=[],this.transformers=t,this.lStr="",this.sh=r,this.lvl=e,this._isAnimated=!!r.k;for(var i=0,s=t.length;i<s;){if(t[i].mProps.dynamicProperties.length){this._isAnimated=!0;break}i+=1}}function SVGStyleData(t,e){this.data=t,this.type=t.ty,this.d="",this.lvl=e,this._mdf=!1,this.closed=!0===t.hd,this.pElem=createNS("path"),this.msElem=null}function DashProperty(t,e,r,i){this.elem=t,this.frameId=-1,this.dataProps=createSizedArray(e.length),this.renderer=r,this.k=!1,this.dashStr="",this.dashArray=createTypedArray("float32",e.length?e.length-1:0),this.dashoffset=createTypedArray("float32",1),this.initDynamicPropertyContainer(i);var s,a,n=e.length||0;for(s=0;s<n;s+=1)a=PropertyFactory.getProp(t,e[s].v,0,0,this),this.k=a.k||this.k,this.dataProps[s]={n:e[s].n,p:a};this.k||this.getValue(!0),this._isAnimated=this.k}function SVGStrokeStyleData(t,e,r){this.initDynamicPropertyContainer(t),this.getValue=this.iterateDynamicProperties,this.o=PropertyFactory.getProp(t,e.o,0,.01,this),this.w=PropertyFactory.getProp(t,e.w,0,null,this),this.d=new DashProperty(t,e.d||{},"svg",this),this.c=PropertyFactory.getProp(t,e.c,1,255,this),this.style=r,this._isAnimated=!!this._isAnimated}function SVGFillStyleData(t,e,r){this.initDynamicPropertyContainer(t),this.getValue=this.iterateDynamicProperties,this.o=PropertyFactory.getProp(t,e.o,0,.01,this),this.c=PropertyFactory.getProp(t,e.c,1,255,this),this.style=r}function SVGNoStyleData(t,e,r){this.initDynamicPropertyContainer(t),this.getValue=this.iterateDynamicProperties,this.style=r}function GradientProperty(t,e,r){this.data=e,this.c=createTypedArray("uint8c",4*e.p);var i=e.k.k[0].s?e.k.k[0].s.length-4*e.p:e.k.k.length-4*e.p;this.o=createTypedArray("float32",i),this._cmdf=!1,this._omdf=!1,this._collapsable=this.checkCollapsable(),this._hasOpacity=i,this.initDynamicPropertyContainer(r),this.prop=PropertyFactory.getProp(t,e.k,1,null,this),this.k=this.prop.k,this.getValue(!0)}function SVGGradientFillStyleData(t,e,r){this.initDynamicPropertyContainer(t),this.getValue=this.iterateDynamicProperties,this.initGradientData(t,e,r)}function SVGGradientStrokeStyleData(t,e,r){this.initDynamicPropertyContainer(t),this.getValue=this.iterateDynamicProperties,this.w=PropertyFactory.getProp(t,e.w,0,null,this),this.d=new DashProperty(t,e.d||{},"svg",this),this.initGradientData(t,e,r),this._isAnimated=!!this._isAnimated}function ShapeGroupData(){this.it=[],this.prevViewData=[],this.gr=createNS("g")}function SVGTransformData(t,e,r){this.transform={mProps:t,op:e,container:r},this.elements=[],this._isAnimated=this.transform.mProps.dynamicProperties.length||this.transform.op.effectsSequence.length}SVGShapeData.prototype.setAsAnimated=function(){this._isAnimated=!0},SVGStyleData.prototype.reset=function(){this.d="",this._mdf=!1},DashProperty.prototype.getValue=function(t){if((this.elem.globalData.frameId!==this.frameId||t)&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf=this._mdf||t,this._mdf)){var e=0,r=this.dataProps.length;for("svg"===this.renderer&&(this.dashStr=""),e=0;e<r;e+=1)"o"!==this.dataProps[e].n?"svg"===this.renderer?this.dashStr+=" "+this.dataProps[e].p.v:this.dashArray[e]=this.dataProps[e].p.v:this.dashoffset[0]=this.dataProps[e].p.v}},extendPrototype([DynamicPropertyContainer],DashProperty),extendPrototype([DynamicPropertyContainer],SVGStrokeStyleData),extendPrototype([DynamicPropertyContainer],SVGFillStyleData),extendPrototype([DynamicPropertyContainer],SVGNoStyleData),GradientProperty.prototype.comparePoints=function(t,e){for(var r=0,i=this.o.length/2;r<i;){if(Math.abs(t[4*r]-t[4*e+2*r])>.01)return!1;r+=1}return!0},GradientProperty.prototype.checkCollapsable=function(){if(this.o.length/2!=this.c.length/4)return!1;if(this.data.k.k[0].s)for(var t=0,e=this.data.k.k.length;t<e;){if(!this.comparePoints(this.data.k.k[t].s,this.data.p))return!1;t+=1}else if(!this.comparePoints(this.data.k.k,this.data.p))return!1;return!0},GradientProperty.prototype.getValue=function(t){if(this.prop.getValue(),this._mdf=!1,this._cmdf=!1,this._omdf=!1,this.prop._mdf||t){var e,r,i,s=4*this.data.p;for(e=0;e<s;e+=1)r=e%4==0?100:255,i=Math.round(this.prop.v[e]*r),this.c[e]!==i&&(this.c[e]=i,this._cmdf=!t);if(this.o.length)for(s=this.prop.v.length,e=4*this.data.p;e<s;e+=1)r=e%2==0?100:1,i=e%2==0?Math.round(100*this.prop.v[e]):this.prop.v[e],this.o[e-4*this.data.p]!==i&&(this.o[e-4*this.data.p]=i,this._omdf=!t);this._mdf=!t}},extendPrototype([DynamicPropertyContainer],GradientProperty),SVGGradientFillStyleData.prototype.initGradientData=function(t,e,r){this.o=PropertyFactory.getProp(t,e.o,0,.01,this),this.s=PropertyFactory.getProp(t,e.s,1,null,this),this.e=PropertyFactory.getProp(t,e.e,1,null,this),this.h=PropertyFactory.getProp(t,e.h||{k:0},0,.01,this),this.a=PropertyFactory.getProp(t,e.a||{k:0},0,degToRads,this),this.g=new GradientProperty(t,e.g,this),this.style=r,this.stops=[],this.setGradientData(r.pElem,e),this.setGradientOpacity(e,r),this._isAnimated=!!this._isAnimated},SVGGradientFillStyleData.prototype.setGradientData=function(t,e){var r=createElementID(),i=createNS(1===e.t?"linearGradient":"radialGradient");i.setAttribute("id",r),i.setAttribute("spreadMethod","pad"),i.setAttribute("gradientUnits","userSpaceOnUse");var s,a,n,o=[];for(n=4*e.g.p,a=0;a<n;a+=4)s=createNS("stop"),i.appendChild(s),o.push(s);t.setAttribute("gf"===e.ty?"fill":"stroke","url("+getLocationHref()+"#"+r+")"),this.gf=i,this.cst=o},SVGGradientFillStyleData.prototype.setGradientOpacity=function(t,e){if(this.g._hasOpacity&&!this.g._collapsable){var r,i,s,a=createNS("mask"),n=createNS("path");a.appendChild(n);var o=createElementID(),h=createElementID();a.setAttribute("id",h);var l=createNS(1===t.t?"linearGradient":"radialGradient");l.setAttribute("id",o),l.setAttribute("spreadMethod","pad"),l.setAttribute("gradientUnits","userSpaceOnUse"),s=t.g.k.k[0].s?t.g.k.k[0].s.length:t.g.k.k.length;var p=this.stops;for(i=4*t.g.p;i<s;i+=2)(r=createNS("stop")).setAttribute("stop-color","rgb(255,255,255)"),l.appendChild(r),p.push(r);n.setAttribute("gf"===t.ty?"fill":"stroke","url("+getLocationHref()+"#"+o+")"),"gs"===t.ty&&(n.setAttribute("stroke-linecap",lineCapEnum[t.lc||2]),n.setAttribute("stroke-linejoin",lineJoinEnum[t.lj||2]),1===t.lj&&n.setAttribute("stroke-miterlimit",t.ml)),this.of=l,this.ms=a,this.ost=p,this.maskId=h,e.msElem=n}},extendPrototype([DynamicPropertyContainer],SVGGradientFillStyleData),extendPrototype([SVGGradientFillStyleData,DynamicPropertyContainer],SVGGradientStrokeStyleData);var buildShapeString=function(t,e,r,i){if(0===e)return"";var s,a=t.o,n=t.i,o=t.v,h=" M"+i.applyToPointStringified(o[0][0],o[0][1]);for(s=1;s<e;s+=1)h+=" C"+i.applyToPointStringified(a[s-1][0],a[s-1][1])+" "+i.applyToPointStringified(n[s][0],n[s][1])+" "+i.applyToPointStringified(o[s][0],o[s][1]);return r&&e&&(h+=" C"+i.applyToPointStringified(a[s-1][0],a[s-1][1])+" "+i.applyToPointStringified(n[0][0],n[0][1])+" "+i.applyToPointStringified(o[0][0],o[0][1]),h+="z"),h},SVGElementsRenderer=function(){var t=new Matrix,e=new Matrix;function r(t,e,r){(r||e.transform.op._mdf)&&e.transform.container.setAttribute("opacity",e.transform.op.v),(r||e.transform.mProps._mdf)&&e.transform.container.setAttribute("transform",e.transform.mProps.v.to2dCSS())}function i(){}function s(r,i,s){var a,n,o,h,l,p,f,c,m,u,d=i.styles.length,y=i.lvl;for(p=0;p<d;p+=1){if(h=i.sh._mdf||s,i.styles[p].lvl<y){for(c=e.reset(),m=y-i.styles[p].lvl,u=i.transformers.length-1;!h&&m>0;)h=i.transformers[u].mProps._mdf||h,m-=1,u-=1;if(h)for(m=y-i.styles[p].lvl,u=i.transformers.length-1;m>0;)c.multiply(i.transformers[u].mProps.v),m-=1,u-=1}else c=t;if(n=(f=i.sh.paths)._length,h){for(o="",a=0;a<n;a+=1)(l=f.shapes[a])&&l._length&&(o+=buildShapeString(l,l._length,l.c,c));i.caches[p]=o}else o=i.caches[p];i.styles[p].d+=!0===r.hd?"":o,i.styles[p]._mdf=h||i.styles[p]._mdf}}function a(t,e,r){var i=e.style;(e.c._mdf||r)&&i.pElem.setAttribute("fill","rgb("+bmFloor(e.c.v[0])+","+bmFloor(e.c.v[1])+","+bmFloor(e.c.v[2])+")"),(e.o._mdf||r)&&i.pElem.setAttribute("fill-opacity",e.o.v)}function n(t,e,r){o(t,e,r),h(t,e,r)}function o(t,e,r){var i,s,a,n,o,h=e.gf,l=e.g._hasOpacity,p=e.s.v,f=e.e.v;if(e.o._mdf||r){var c="gf"===t.ty?"fill-opacity":"stroke-opacity";e.style.pElem.setAttribute(c,e.o.v)}if(e.s._mdf||r){var m=1===t.t?"x1":"cx",u="x1"===m?"y1":"cy";h.setAttribute(m,p[0]),h.setAttribute(u,p[1]),l&&!e.g._collapsable&&(e.of.setAttribute(m,p[0]),e.of.setAttribute(u,p[1]))}if(e.g._cmdf||r){i=e.cst;var d=e.g.c;for(a=i.length,s=0;s<a;s+=1)(n=i[s]).setAttribute("offset",d[4*s]+"%"),n.setAttribute("stop-color","rgb("+d[4*s+1]+","+d[4*s+2]+","+d[4*s+3]+")")}if(l&&(e.g._omdf||r)){var y=e.g.o;for(a=(i=e.g._collapsable?e.cst:e.ost).length,s=0;s<a;s+=1)n=i[s],e.g._collapsable||n.setAttribute("offset",y[2*s]+"%"),n.setAttribute("stop-opacity",y[2*s+1])}if(1===t.t)(e.e._mdf||r)&&(h.setAttribute("x2",f[0]),h.setAttribute("y2",f[1]),l&&!e.g._collapsable&&(e.of.setAttribute("x2",f[0]),e.of.setAttribute("y2",f[1])));else if((e.s._mdf||e.e._mdf||r)&&(o=Math.sqrt(Math.pow(p[0]-f[0],2)+Math.pow(p[1]-f[1],2)),h.setAttribute("r",o),l&&!e.g._collapsable&&e.of.setAttribute("r",o)),e.e._mdf||e.h._mdf||e.a._mdf||r){o||(o=Math.sqrt(Math.pow(p[0]-f[0],2)+Math.pow(p[1]-f[1],2)));var g=Math.atan2(f[1]-p[1],f[0]-p[0]),v=e.h.v;v>=1?v=.99:v<=-1&&(v=-.99);var b=o*v,x=Math.cos(g+e.a.v)*b+p[0],P=Math.sin(g+e.a.v)*b+p[1];h.setAttribute("fx",x),h.setAttribute("fy",P),l&&!e.g._collapsable&&(e.of.setAttribute("fx",x),e.of.setAttribute("fy",P))}}function h(t,e,r){var i=e.style,s=e.d;s&&(s._mdf||r)&&s.dashStr&&(i.pElem.setAttribute("stroke-dasharray",s.dashStr),i.pElem.setAttribute("stroke-dashoffset",s.dashoffset[0])),e.c&&(e.c._mdf||r)&&i.pElem.setAttribute("stroke","rgb("+bmFloor(e.c.v[0])+","+bmFloor(e.c.v[1])+","+bmFloor(e.c.v[2])+")"),(e.o._mdf||r)&&i.pElem.setAttribute("stroke-opacity",e.o.v),(e.w._mdf||r)&&(i.pElem.setAttribute("stroke-width",e.w.v),i.msElem&&i.msElem.setAttribute("stroke-width",e.w.v))}return{createRenderFunction:function(t){switch(t.ty){case"fl":return a;case"gf":return o;case"gs":return n;case"st":return h;case"sh":case"el":case"rc":case"sr":return s;case"tr":return r;case"no":return i;default:return null}}}}();function SVGShapeElement(t,e,r){this.shapes=[],this.shapesData=t.shapes,this.stylesList=[],this.shapeModifiers=[],this.itemsData=[],this.processedElements=[],this.animatedContents=[],this.initElement(t,e,r),this.prevViewData=[]}function LetterProps(t,e,r,i,s,a){this.o=t,this.sw=e,this.sc=r,this.fc=i,this.m=s,this.p=a,this._mdf={o:!0,sw:!!e,sc:!!r,fc:!!i,m:!0,p:!0}}function TextProperty(t,e){this._frameId=initialDefaultFrame,this.pv="",this.v="",this.kf=!1,this._isFirstFrame=!0,this._mdf=!1,e.d&&e.d.sid&&(e.d=t.globalData.slotManager.getProp(e.d)),this.data=e,this.elem=t,this.comp=this.elem.comp,this.keysIndex=0,this.canResize=!1,this.minimumFontSize=1,this.effectsSequence=[],this.currentData={ascent:0,boxWidth:this.defaultBoxWidth,f:"",fStyle:"",fWeight:"",fc:"",j:"",justifyOffset:"",l:[],lh:0,lineWidths:[],ls:"",of:"",s:"",sc:"",sw:0,t:0,tr:0,sz:0,ps:null,fillColorAnim:!1,strokeColorAnim:!1,strokeWidthAnim:!1,yOffset:0,finalSize:0,finalText:[],finalLineHeight:0,__complete:!1},this.copyData(this.currentData,this.data.d.k[0].s),this.searchProperty()||this.completeTextData(this.currentData)}extendPrototype([BaseElement,TransformElement,SVGBaseElement,IShapeElement,HierarchyElement,FrameElement,RenderableDOMElement],SVGShapeElement),SVGShapeElement.prototype.initSecondaryElement=function(){},SVGShapeElement.prototype.identityMatrix=new Matrix,SVGShapeElement.prototype.buildExpressionInterface=function(){},SVGShapeElement.prototype.createContent=function(){this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.layerElement,0,[],!0),this.filterUniqueShapes()},SVGShapeElement.prototype.filterUniqueShapes=function(){var t,e,r,i,s=this.shapes.length,a=this.stylesList.length,n=[],o=!1;for(r=0;r<a;r+=1){for(i=this.stylesList[r],o=!1,n.length=0,t=0;t<s;t+=1)-1!==(e=this.shapes[t]).styles.indexOf(i)&&(n.push(e),o=e._isAnimated||o);n.length>1&&o&&this.setShapesAsAnimated(n)}},SVGShapeElement.prototype.setShapesAsAnimated=function(t){var e,r=t.length;for(e=0;e<r;e+=1)t[e].setAsAnimated()},SVGShapeElement.prototype.createStyleElement=function(t,e){var r,i=new SVGStyleData(t,e),s=i.pElem;if("st"===t.ty)r=new SVGStrokeStyleData(this,t,i);else if("fl"===t.ty)r=new SVGFillStyleData(this,t,i);else if("gf"===t.ty||"gs"===t.ty){r=new("gf"===t.ty?SVGGradientFillStyleData:SVGGradientStrokeStyleData)(this,t,i),this.globalData.defs.appendChild(r.gf),r.maskId&&(this.globalData.defs.appendChild(r.ms),this.globalData.defs.appendChild(r.of),s.setAttribute("mask","url("+getLocationHref()+"#"+r.maskId+")"))}else"no"===t.ty&&(r=new SVGNoStyleData(this,t,i));return("st"===t.ty||"gs"===t.ty)&&(s.setAttribute("stroke-linecap",lineCapEnum[t.lc||2]),s.setAttribute("stroke-linejoin",lineJoinEnum[t.lj||2]),s.setAttribute("fill-opacity","0"),1===t.lj&&s.setAttribute("stroke-miterlimit",t.ml)),2===t.r&&s.setAttribute("fill-rule","evenodd"),t.ln&&s.setAttribute("id",t.ln),t.cl&&s.setAttribute("class",t.cl),t.bm&&(s.style["mix-blend-mode"]=getBlendMode(t.bm)),this.stylesList.push(i),this.addToAnimatedContents(t,r),r},SVGShapeElement.prototype.createGroupElement=function(t){var e=new ShapeGroupData;return t.ln&&e.gr.setAttribute("id",t.ln),t.cl&&e.gr.setAttribute("class",t.cl),t.bm&&(e.gr.style["mix-blend-mode"]=getBlendMode(t.bm)),e},SVGShapeElement.prototype.createTransformElement=function(t,e){var r=TransformPropertyFactory.getTransformProperty(this,t,this),i=new SVGTransformData(r,r.o,e);return this.addToAnimatedContents(t,i),i},SVGShapeElement.prototype.createShapeElement=function(t,e,r){var i=4;"rc"===t.ty?i=5:"el"===t.ty?i=6:"sr"===t.ty&&(i=7);var s=new SVGShapeData(e,r,ShapePropertyFactory.getShapeProp(this,t,i,this));return this.shapes.push(s),this.addShapeToModifiers(s),this.addToAnimatedContents(t,s),s},SVGShapeElement.prototype.addToAnimatedContents=function(t,e){for(var r=0,i=this.animatedContents.length;r<i;){if(this.animatedContents[r].element===e)return;r+=1}this.animatedContents.push({fn:SVGElementsRenderer.createRenderFunction(t),element:e,data:t})},SVGShapeElement.prototype.setElementStyles=function(t){var e,r=t.styles,i=this.stylesList.length;for(e=0;e<i;e+=1)this.stylesList[e].closed||r.push(this.stylesList[e])},SVGShapeElement.prototype.reloadShapes=function(){this._isFirstFrame=!0;var t,e=this.itemsData.length;for(t=0;t<e;t+=1)this.prevViewData[t]=this.itemsData[t];for(this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.layerElement,0,[],!0),this.filterUniqueShapes(),e=this.dynamicProperties.length,t=0;t<e;t+=1)this.dynamicProperties[t].getValue();this.renderModifiers()},SVGShapeElement.prototype.searchShapes=function(t,e,r,i,s,a,n){var o,h,l,p,f,c,m=[].concat(a),u=t.length-1,d=[],y=[];for(o=u;o>=0;o-=1){if((c=this.searchProcessedElement(t[o]))?e[o]=r[c-1]:t[o]._render=n,"fl"===t[o].ty||"st"===t[o].ty||"gf"===t[o].ty||"gs"===t[o].ty||"no"===t[o].ty)c?e[o].style.closed=!1:e[o]=this.createStyleElement(t[o],s),t[o]._render&&e[o].style.pElem.parentNode!==i&&i.appendChild(e[o].style.pElem),d.push(e[o].style);else if("gr"===t[o].ty){if(c)for(l=e[o].it.length,h=0;h<l;h+=1)e[o].prevViewData[h]=e[o].it[h];else e[o]=this.createGroupElement(t[o]);this.searchShapes(t[o].it,e[o].it,e[o].prevViewData,e[o].gr,s+1,m,n),t[o]._render&&e[o].gr.parentNode!==i&&i.appendChild(e[o].gr)}else"tr"===t[o].ty?(c||(e[o]=this.createTransformElement(t[o],i)),p=e[o].transform,m.push(p)):"sh"===t[o].ty||"rc"===t[o].ty||"el"===t[o].ty||"sr"===t[o].ty?(c||(e[o]=this.createShapeElement(t[o],m,s)),this.setElementStyles(e[o])):"tm"===t[o].ty||"rd"===t[o].ty||"ms"===t[o].ty||"pb"===t[o].ty||"zz"===t[o].ty||"op"===t[o].ty?(c?(f=e[o]).closed=!1:((f=ShapeModifiers.getModifier(t[o].ty)).init(this,t[o]),e[o]=f,this.shapeModifiers.push(f)),y.push(f)):"rp"===t[o].ty&&(c?(f=e[o]).closed=!0:(f=ShapeModifiers.getModifier(t[o].ty),e[o]=f,f.init(this,t,o,e),this.shapeModifiers.push(f),n=!1),y.push(f));this.addProcessedElement(t[o],o+1)}for(u=d.length,o=0;o<u;o+=1)d[o].closed=!0;for(u=y.length,o=0;o<u;o+=1)y[o].closed=!0},SVGShapeElement.prototype.renderInnerContent=function(){this.renderModifiers();var t,e=this.stylesList.length;for(t=0;t<e;t+=1)this.stylesList[t].reset();for(this.renderShape(),t=0;t<e;t+=1)(this.stylesList[t]._mdf||this._isFirstFrame)&&(this.stylesList[t].msElem&&(this.stylesList[t].msElem.setAttribute("d",this.stylesList[t].d),this.stylesList[t].d="M0 0"+this.stylesList[t].d),this.stylesList[t].pElem.setAttribute("d",this.stylesList[t].d||"M0 0"))},SVGShapeElement.prototype.renderShape=function(){var t,e,r=this.animatedContents.length;for(t=0;t<r;t+=1)e=this.animatedContents[t],(this._isFirstFrame||e.element._isAnimated)&&!0!==e.data&&e.fn(e.data,e.element,this._isFirstFrame)},SVGShapeElement.prototype.destroy=function(){this.destroyBaseElement(),this.shapesData=null,this.itemsData=null},LetterProps.prototype.update=function(t,e,r,i,s,a){this._mdf.o=!1,this._mdf.sw=!1,this._mdf.sc=!1,this._mdf.fc=!1,this._mdf.m=!1,this._mdf.p=!1;var n=!1;return this.o!==t&&(this.o=t,this._mdf.o=!0,n=!0),this.sw!==e&&(this.sw=e,this._mdf.sw=!0,n=!0),this.sc!==r&&(this.sc=r,this._mdf.sc=!0,n=!0),this.fc!==i&&(this.fc=i,this._mdf.fc=!0,n=!0),this.m!==s&&(this.m=s,this._mdf.m=!0,n=!0),a.length&&(this.p[0]!==a[0]||this.p[1]!==a[1]||this.p[4]!==a[4]||this.p[5]!==a[5]||this.p[12]!==a[12]||this.p[13]!==a[13])&&(this.p=a,this._mdf.p=!0,n=!0),n},TextProperty.prototype.defaultBoxWidth=[0,0],TextProperty.prototype.copyData=function(t,e){for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t},TextProperty.prototype.setCurrentData=function(t){t.__complete||this.completeTextData(t),this.currentData=t,this.currentData.boxWidth=this.currentData.boxWidth||this.defaultBoxWidth,this._mdf=!0},TextProperty.prototype.searchProperty=function(){return this.searchKeyframes()},TextProperty.prototype.searchKeyframes=function(){return this.kf=this.data.d.k.length>1,this.kf&&this.addEffect(this.getKeyframeValue.bind(this)),this.kf},TextProperty.prototype.addEffect=function(t){this.effectsSequence.push(t),this.elem.addDynamicProperty(this)},TextProperty.prototype.getValue=function(t){if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length||t){this.currentData.t=this.data.d.k[this.keysIndex].s.t;var e=this.currentData,r=this.keysIndex;if(this.lock)return void this.setCurrentData(this.currentData);this.lock=!0,this._mdf=!1;var i,s=this.effectsSequence.length,a=t||this.data.d.k[this.keysIndex].s;for(i=0;i<s;i+=1)a=r!==this.keysIndex?this.effectsSequence[i](a,a.t):this.effectsSequence[i](this.currentData,a.t);e!==a&&this.setCurrentData(a),this.v=this.currentData,this.pv=this.v,this.lock=!1,this.frameId=this.elem.globalData.frameId}},TextProperty.prototype.getKeyframeValue=function(){for(var t=this.data.d.k,e=this.elem.comp.renderedFrame,r=0,i=t.length;r<=i-1&&!(r===i-1||t[r+1].t>e);)r+=1;return this.keysIndex!==r&&(this.keysIndex=r),this.data.d.k[this.keysIndex].s},TextProperty.prototype.buildFinalText=function(t){for(var e,r,i=[],s=0,a=t.length,n=!1,o=!1,h="";s<a;)n=o,o=!1,e=t.charCodeAt(s),h=t.charAt(s),FontManager.isCombinedCharacter(e)?n=!0:e>=55296&&e<=56319?FontManager.isRegionalFlag(t,s)?h=t.substr(s,14):(r=t.charCodeAt(s+1))>=56320&&r<=57343&&(FontManager.isModifier(e,r)?(h=t.substr(s,2),n=!0):h=FontManager.isFlagEmoji(t.substr(s,4))?t.substr(s,4):t.substr(s,2)):e>56319?(r=t.charCodeAt(s+1),FontManager.isVariationSelector(e)&&(n=!0)):FontManager.isZeroWidthJoiner(e)&&(n=!0,o=!0),n?(i[i.length-1]+=h,n=!1):i.push(h),s+=h.length;return i},TextProperty.prototype.completeTextData=function(t){t.__complete=!0;var e,r,i,s,a,n,o,h=this.elem.globalData.fontManager,l=this.data,p=[],f=0,c=l.m.g,m=0,u=0,d=0,y=[],g=0,v=0,b=h.getFontByName(t.f),x=0,P=getFontProperties(b);t.fWeight=P.weight,t.fStyle=P.style,t.finalSize=t.s,t.finalText=this.buildFinalText(t.t),r=t.finalText.length,t.finalLineHeight=t.lh;var S,E=t.tr/1e3*t.finalSize;if(t.sz)for(var C,_,k=!0,A=t.sz[0],T=t.sz[1];k;){C=0,g=0,r=(_=this.buildFinalText(t.t)).length,E=t.tr/1e3*t.finalSize;var M=-1;for(e=0;e<r;e+=1)S=_[e].charCodeAt(0),i=!1," "===_[e]?M=e:(13===S||3===S)&&(g=0,i=!0,C+=t.finalLineHeight||1.2*t.finalSize),h.chars?(o=h.getCharData(_[e],b.fStyle,b.fFamily),x=i?0:o.w*t.finalSize/100):x=h.measureText(_[e],t.f,t.finalSize),g+x>A&&" "!==_[e]?(-1===M?r+=1:e=M,C+=t.finalLineHeight||1.2*t.finalSize,_.splice(e,M===e?1:0,"\r"),M=-1,g=0):(g+=x,g+=E);C+=b.ascent*t.finalSize/100,this.canResize&&t.finalSize>this.minimumFontSize&&T<C?(t.finalSize-=1,t.finalLineHeight=t.finalSize*t.lh/t.s):(t.finalText=_,r=t.finalText.length,k=!1)}g=-E,x=0;var D,w=0;for(e=0;e<r;e+=1)if(i=!1,13===(S=(D=t.finalText[e]).charCodeAt(0))||3===S?(w=0,y.push(g),v=g>v?g:v,g=-2*E,s="",i=!0,d+=1):s=D,h.chars?(o=h.getCharData(D,b.fStyle,h.getFontByName(t.f).fFamily),x=i?0:o.w*t.finalSize/100):x=h.measureText(s,t.f,t.finalSize)," "===D?w+=x+E:(g+=x+E+w,w=0),p.push({l:x,an:x,add:m,n:i,anIndexes:[],val:s,line:d,animatorJustifyOffset:0}),2==c){if(m+=x,""===s||" "===s||e===r-1){for((""===s||" "===s)&&(m-=x);u<=e;)p[u].an=m,p[u].ind=f,p[u].extra=x,u+=1;f+=1,m=0}}else if(3==c){if(m+=x,""===s||e===r-1){for(""===s&&(m-=x);u<=e;)p[u].an=m,p[u].ind=f,p[u].extra=x,u+=1;m=0,f+=1}}else p[f].ind=f,p[f].extra=0,f+=1;if(t.l=p,v=g>v?g:v,y.push(g),t.sz)t.boxWidth=t.sz[0],t.justifyOffset=0;else switch(t.boxWidth=v,t.j){case 1:t.justifyOffset=-t.boxWidth;break;case 2:t.justifyOffset=-t.boxWidth/2;break;default:t.justifyOffset=0}t.lineWidths=y;var F,I,V=l.a;n=V.length;var B,R,L=[];for(a=0;a<n;a+=1){for((F=V[a]).a.sc&&(t.strokeColorAnim=!0),F.a.sw&&(t.strokeWidthAnim=!0),(F.a.fc||F.a.fh||F.a.fs||F.a.fb)&&(t.fillColorAnim=!0),R=0,B=F.s.b,e=0;e<r;e+=1)(I=p[e]).anIndexes[a]=R,(1==B&&""!==I.val||2==B&&""!==I.val&&" "!==I.val||3==B&&(I.n||" "==I.val||e==r-1)||4==B&&(I.n||e==r-1))&&(1===F.s.rn&&L.push(R),R+=1);l.a[a].s.totalChars=R;var O,z=-1;if(1===F.s.rn)for(e=0;e<r;e+=1)z!=(I=p[e]).anIndexes[a]&&(z=I.anIndexes[a],O=L.splice(Math.floor(Math.random()*L.length),1)[0]),I.anIndexes[a]=O}t.yOffset=t.finalLineHeight||1.2*t.finalSize,t.ls=t.ls||0,t.ascent=b.ascent*t.finalSize/100},TextProperty.prototype.updateDocumentData=function(t,e){e=void 0===e?this.keysIndex:e;var r=this.copyData({},this.data.d.k[e].s);r=this.copyData(r,t),this.data.d.k[e].s=r,this.recalculate(e),this.setCurrentData(r),this.elem.addDynamicProperty(this)},TextProperty.prototype.recalculate=function(t){var e=this.data.d.k[t].s;e.__complete=!1,this.keysIndex=0,this._isFirstFrame=!0,this.getValue(e)},TextProperty.prototype.canResizeFont=function(t){this.canResize=t,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)},TextProperty.prototype.setMinimumFontSize=function(t){this.minimumFontSize=Math.floor(t)||1,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)};var TextSelectorProp=function(){var t=Math.max,e=Math.min,r=Math.floor;function i(t,e){this._currentTextLength=-1,this.k=!1,this.data=e,this.elem=t,this.comp=t.comp,this.finalS=0,this.finalE=0,this.initDynamicPropertyContainer(t),this.s=PropertyFactory.getProp(t,e.s||{k:0},0,0,this),this.e="e"in e?PropertyFactory.getProp(t,e.e,0,0,this):{v:100},this.o=PropertyFactory.getProp(t,e.o||{k:0},0,0,this),this.xe=PropertyFactory.getProp(t,e.xe||{k:0},0,0,this),this.ne=PropertyFactory.getProp(t,e.ne||{k:0},0,0,this),this.sm=PropertyFactory.getProp(t,e.sm||{k:100},0,0,this),this.a=PropertyFactory.getProp(t,e.a,0,.01,this),this.dynamicProperties.length||this.getValue()}return i.prototype={getMult:function(i){this._currentTextLength!==this.elem.textProperty.currentData.l.length&&this.getValue();var s=0,a=0,n=1,o=1;this.ne.v>0?s=this.ne.v/100:a=-this.ne.v/100,this.xe.v>0?n=1-this.xe.v/100:o=1+this.xe.v/100;var h=BezierFactory.getBezierEasing(s,a,n,o).get,l=0,p=this.finalS,f=this.finalE,c=this.data.sh;if(2===c)l=h(l=f===p?i>=f?1:0:t(0,e(.5/(f-p)+(i-p)/(f-p),1)));else if(3===c)l=h(l=f===p?i>=f?0:1:1-t(0,e(.5/(f-p)+(i-p)/(f-p),1)));else if(4===c)f===p?l=0:(l=t(0,e(.5/(f-p)+(i-p)/(f-p),1)))<.5?l*=2:l=1-2*(l-.5),l=h(l);else if(5===c){if(f===p)l=0;else{var m=f-p,u=-m/2+(i=e(t(0,i+.5-p),f-p)),d=m/2;l=Math.sqrt(1-u*u/(d*d))}l=h(l)}else 6===c?(f===p?l=0:(i=e(t(0,i+.5-p),f-p),l=(1+Math.cos(Math.PI+2*Math.PI*i/(f-p)))/2),l=h(l)):(i>=r(p)&&(l=t(0,e(i-p<0?e(f,1)-(p-i):f-i,1))),l=h(l));if(100!==this.sm.v){var y=.01*this.sm.v;0===y&&(y=1e-8);var g=.5-.5*y;l<g?l=0:(l=(l-g)/y)>1&&(l=1)}return l*this.a.v},getValue:function(t){this.iterateDynamicProperties(),this._mdf=t||this._mdf,this._currentTextLength=this.elem.textProperty.currentData.l.length||0,t&&2===this.data.r&&(this.e.v=this._currentTextLength);var e=2===this.data.r?1:100/this.data.totalChars,r=this.o.v/e,i=this.s.v/e+r,s=this.e.v/e+r;if(i>s){var a=i;i=s,s=a}this.finalS=i,this.finalE=s}},extendPrototype([DynamicPropertyContainer],i),{getTextSelectorProp:function(t,e,r){return new i(t,e,r)}}}();function TextAnimatorDataProperty(t,e,r){var i={propType:!1},s=PropertyFactory.getProp,a=e.a;this.a={r:a.r?s(t,a.r,0,degToRads,r):i,rx:a.rx?s(t,a.rx,0,degToRads,r):i,ry:a.ry?s(t,a.ry,0,degToRads,r):i,sk:a.sk?s(t,a.sk,0,degToRads,r):i,sa:a.sa?s(t,a.sa,0,degToRads,r):i,s:a.s?s(t,a.s,1,.01,r):i,a:a.a?s(t,a.a,1,0,r):i,o:a.o?s(t,a.o,0,.01,r):i,p:a.p?s(t,a.p,1,0,r):i,sw:a.sw?s(t,a.sw,0,0,r):i,sc:a.sc?s(t,a.sc,1,0,r):i,fc:a.fc?s(t,a.fc,1,0,r):i,fh:a.fh?s(t,a.fh,0,0,r):i,fs:a.fs?s(t,a.fs,0,.01,r):i,fb:a.fb?s(t,a.fb,0,.01,r):i,t:a.t?s(t,a.t,0,0,r):i},this.s=TextSelectorProp.getTextSelectorProp(t,e.s,r),this.s.t=e.s.t}function TextAnimatorProperty(t,e,r){this._isFirstFrame=!0,this._hasMaskedPath=!1,this._frameId=-1,this._textData=t,this._renderType=e,this._elem=r,this._animatorsData=createSizedArray(this._textData.a.length),this._pathData={},this._moreOptions={alignment:{}},this.renderedLetters=[],this.lettersChangedFlag=!1,this.initDynamicPropertyContainer(r)}function ITextElement(){}TextAnimatorProperty.prototype.searchProperties=function(){var t,e,r=this._textData.a.length,i=PropertyFactory.getProp;for(t=0;t<r;t+=1)e=this._textData.a[t],this._animatorsData[t]=new TextAnimatorDataProperty(this._elem,e,this);this._textData.p&&"m"in this._textData.p?(this._pathData={a:i(this._elem,this._textData.p.a,0,0,this),f:i(this._elem,this._textData.p.f,0,0,this),l:i(this._elem,this._textData.p.l,0,0,this),r:i(this._elem,this._textData.p.r,0,0,this),p:i(this._elem,this._textData.p.p,0,0,this),m:this._elem.maskManager.getMaskProperty(this._textData.p.m)},this._hasMaskedPath=!0):this._hasMaskedPath=!1,this._moreOptions.alignment=i(this._elem,this._textData.m.a,1,0,this)},TextAnimatorProperty.prototype.getMeasures=function(t,e){if(this.lettersChangedFlag=e,this._mdf||this._isFirstFrame||e||this._hasMaskedPath&&this._pathData.m._mdf){this._isFirstFrame=!1;var r,i,s,a,n,o,h,l,p,f,c,m,u,d,y,g,v,b,x,P=this._moreOptions.alignment.v,S=this._animatorsData,E=this._textData,C=this.mHelper,_=this._renderType,k=this.renderedLetters.length,A=t.l;if(this._hasMaskedPath){if(x=this._pathData.m,!this._pathData.n||this._pathData._mdf){var T,M=x.v;for(this._pathData.r.v&&(M=M.reverse()),n={tLength:0,segments:[]},a=M._length-1,g=0,s=0;s<a;s+=1)T=bez.buildBezierData(M.v[s],M.v[s+1],[M.o[s][0]-M.v[s][0],M.o[s][1]-M.v[s][1]],[M.i[s+1][0]-M.v[s+1][0],M.i[s+1][1]-M.v[s+1][1]]),n.tLength+=T.segmentLength,n.segments.push(T),g+=T.segmentLength;s=a,x.v.c&&(T=bez.buildBezierData(M.v[s],M.v[0],[M.o[s][0]-M.v[s][0],M.o[s][1]-M.v[s][1]],[M.i[0][0]-M.v[0][0],M.i[0][1]-M.v[0][1]]),n.tLength+=T.segmentLength,n.segments.push(T),g+=T.segmentLength),this._pathData.pi=n}if(n=this._pathData.pi,o=this._pathData.f.v,c=0,f=1,l=0,p=!0,d=n.segments,o<0&&x.v.c)for(n.tLength<Math.abs(o)&&(o=-Math.abs(o)%n.tLength),f=(u=d[c=d.length-1].points).length-1;o<0;)o+=u[f].partialLength,(f-=1)<0&&(f=(u=d[c-=1].points).length-1);m=(u=d[c].points)[f-1],y=(h=u[f]).partialLength}a=A.length,r=0,i=0;var D,w,F,I,V=1.2*t.finalSize*.714,B=!0;F=S.length;var R,L,O,z,G,N,j,H,q,W,$,Y,J,X=-1,Z=o,K=c,U=f,Q=-1,tt="",et=this.defaultPropsArray;if(2===t.j||1===t.j){var rt=0,it=0,st=2===t.j?-.5:-1,at=0,nt=!0;for(s=0;s<a;s+=1)if(A[s].n){for(rt&&(rt+=it);at<s;)A[at].animatorJustifyOffset=rt,at+=1;rt=0,nt=!0}else{for(w=0;w<F;w+=1)(D=S[w].a).t.propType&&(nt&&2===t.j&&(it+=D.t.v*st),(R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars)).length?rt+=D.t.v*R[0]*st:rt+=D.t.v*R*st);nt=!1}for(rt&&(rt+=it);at<s;)A[at].animatorJustifyOffset=rt,at+=1}for(s=0;s<a;s+=1){if(C.reset(),G=1,A[s].n)r=0,i+=t.yOffset,i+=B?1:0,o=Z,B=!1,this._hasMaskedPath&&(f=U,m=(u=d[c=K].points)[f-1],y=(h=u[f]).partialLength,l=0),tt="",Y="",W="",J="",et=this.defaultPropsArray;else{if(this._hasMaskedPath){if(Q!==A[s].line){switch(t.j){case 1:o+=g-t.lineWidths[A[s].line];break;case 2:o+=(g-t.lineWidths[A[s].line])/2}Q=A[s].line}X!==A[s].ind&&(A[X]&&(o+=A[X].extra),o+=A[s].an/2,X=A[s].ind),o+=P[0]*A[s].an*.005;var ot=0;for(w=0;w<F;w+=1)(D=S[w].a).p.propType&&((R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars)).length?ot+=D.p.v[0]*R[0]:ot+=D.p.v[0]*R),D.a.propType&&((R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars)).length?ot+=D.a.v[0]*R[0]:ot+=D.a.v[0]*R);for(p=!0,this._pathData.a.v&&(o=.5*A[0].an+(g-this._pathData.f.v-.5*A[0].an-.5*A[A.length-1].an)*X/(a-1),o+=this._pathData.f.v);p;)l+y>=o+ot||!u?(v=(o+ot-l)/h.partialLength,O=m.point[0]+(h.point[0]-m.point[0])*v,z=m.point[1]+(h.point[1]-m.point[1])*v,C.translate(-P[0]*A[s].an*.005,-P[1]*V*.01),p=!1):u&&(l+=h.partialLength,(f+=1)>=u.length&&(f=0,d[c+=1]?u=d[c].points:x.v.c?(f=0,u=d[c=0].points):(l-=h.partialLength,u=null)),u&&(m=h,y=(h=u[f]).partialLength));L=A[s].an/2-A[s].add,C.translate(-L,0,0)}else L=A[s].an/2-A[s].add,C.translate(-L,0,0),C.translate(-P[0]*A[s].an*.005,-P[1]*V*.01,0);for(w=0;w<F;w+=1)(D=S[w].a).t.propType&&(R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars),(0!==r||0!==t.j)&&(this._hasMaskedPath?R.length?o+=D.t.v*R[0]:o+=D.t.v*R:R.length?r+=D.t.v*R[0]:r+=D.t.v*R));for(t.strokeWidthAnim&&(j=t.sw||0),t.strokeColorAnim&&(N=t.sc?[t.sc[0],t.sc[1],t.sc[2]]:[0,0,0]),t.fillColorAnim&&t.fc&&(H=[t.fc[0],t.fc[1],t.fc[2]]),w=0;w<F;w+=1)(D=S[w].a).a.propType&&((R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars)).length?C.translate(-D.a.v[0]*R[0],-D.a.v[1]*R[1],D.a.v[2]*R[2]):C.translate(-D.a.v[0]*R,-D.a.v[1]*R,D.a.v[2]*R));for(w=0;w<F;w+=1)(D=S[w].a).s.propType&&((R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars)).length?C.scale(1+(D.s.v[0]-1)*R[0],1+(D.s.v[1]-1)*R[1],1):C.scale(1+(D.s.v[0]-1)*R,1+(D.s.v[1]-1)*R,1));for(w=0;w<F;w+=1){if(D=S[w].a,R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars),D.sk.propType&&(R.length?C.skewFromAxis(-D.sk.v*R[0],D.sa.v*R[1]):C.skewFromAxis(-D.sk.v*R,D.sa.v*R)),D.r.propType&&(R.length?C.rotateZ(-D.r.v*R[2]):C.rotateZ(-D.r.v*R)),D.ry.propType&&(R.length?C.rotateY(D.ry.v*R[1]):C.rotateY(D.ry.v*R)),D.rx.propType&&(R.length?C.rotateX(D.rx.v*R[0]):C.rotateX(D.rx.v*R)),D.o.propType&&(R.length?G+=(D.o.v*R[0]-G)*R[0]:G+=(D.o.v*R-G)*R),t.strokeWidthAnim&&D.sw.propType&&(R.length?j+=D.sw.v*R[0]:j+=D.sw.v*R),t.strokeColorAnim&&D.sc.propType)for(q=0;q<3;q+=1)R.length?N[q]+=(D.sc.v[q]-N[q])*R[0]:N[q]+=(D.sc.v[q]-N[q])*R;if(t.fillColorAnim&&t.fc){if(D.fc.propType)for(q=0;q<3;q+=1)R.length?H[q]+=(D.fc.v[q]-H[q])*R[0]:H[q]+=(D.fc.v[q]-H[q])*R;D.fh.propType&&(H=R.length?addHueToRGB(H,D.fh.v*R[0]):addHueToRGB(H,D.fh.v*R)),D.fs.propType&&(H=R.length?addSaturationToRGB(H,D.fs.v*R[0]):addSaturationToRGB(H,D.fs.v*R)),D.fb.propType&&(H=R.length?addBrightnessToRGB(H,D.fb.v*R[0]):addBrightnessToRGB(H,D.fb.v*R))}}for(w=0;w<F;w+=1)(D=S[w].a).p.propType&&(R=S[w].s.getMult(A[s].anIndexes[w],E.a[w].s.totalChars),this._hasMaskedPath?R.length?C.translate(0,D.p.v[1]*R[0],-D.p.v[2]*R[1]):C.translate(0,D.p.v[1]*R,-D.p.v[2]*R):R.length?C.translate(D.p.v[0]*R[0],D.p.v[1]*R[1],-D.p.v[2]*R[2]):C.translate(D.p.v[0]*R,D.p.v[1]*R,-D.p.v[2]*R));if(t.strokeWidthAnim&&(W=j<0?0:j),t.strokeColorAnim&&($="rgb("+Math.round(255*N[0])+","+Math.round(255*N[1])+","+Math.round(255*N[2])+")"),t.fillColorAnim&&t.fc&&(Y="rgb("+Math.round(255*H[0])+","+Math.round(255*H[1])+","+Math.round(255*H[2])+")"),this._hasMaskedPath){if(C.translate(0,-t.ls),C.translate(0,P[1]*V*.01+i,0),this._pathData.p.v){b=(h.point[1]-m.point[1])/(h.point[0]-m.point[0]);var ht=180*Math.atan(b)/Math.PI;h.point[0]<m.point[0]&&(ht+=180),C.rotate(-ht*Math.PI/180)}C.translate(O,z,0),o-=P[0]*A[s].an*.005,A[s+1]&&X!==A[s+1].ind&&(o+=A[s].an/2,o+=.001*t.tr*t.finalSize)}else{switch(C.translate(r,i,0),t.ps&&C.translate(t.ps[0],t.ps[1]+t.ascent,0),t.j){case 1:C.translate(A[s].animatorJustifyOffset+t.justifyOffset+(t.boxWidth-t.lineWidths[A[s].line]),0,0);break;case 2:C.translate(A[s].animatorJustifyOffset+t.justifyOffset+(t.boxWidth-t.lineWidths[A[s].line])/2,0,0)}C.translate(0,-t.ls),C.translate(L,0,0),C.translate(P[0]*A[s].an*.005,P[1]*V*.01,0),r+=A[s].l+.001*t.tr*t.finalSize}"html"===_?tt=C.toCSS():"svg"===_?tt=C.to2dCSS():et=[C.props[0],C.props[1],C.props[2],C.props[3],C.props[4],C.props[5],C.props[6],C.props[7],C.props[8],C.props[9],C.props[10],C.props[11],C.props[12],C.props[13],C.props[14],C.props[15]],J=G}k<=s?(I=new LetterProps(J,W,$,Y,tt,et),this.renderedLetters.push(I),k+=1,this.lettersChangedFlag=!0):(I=this.renderedLetters[s],this.lettersChangedFlag=I.update(J,W,$,Y,tt,et)||this.lettersChangedFlag)}}},TextAnimatorProperty.prototype.getValue=function(){this._elem.globalData.frameId!==this._frameId&&(this._frameId=this._elem.globalData.frameId,this.iterateDynamicProperties())},TextAnimatorProperty.prototype.mHelper=new Matrix,TextAnimatorProperty.prototype.defaultPropsArray=[],extendPrototype([DynamicPropertyContainer],TextAnimatorProperty),ITextElement.prototype.initElement=function(t,e,r){this.lettersChangedFlag=!0,this.initFrame(),this.initBaseData(t,e,r),this.textProperty=new TextProperty(this,t.t,this.dynamicProperties),this.textAnimator=new TextAnimatorProperty(t.t,this.renderType,this),this.initTransform(t,e,r),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide(),this.textAnimator.searchProperties(this.dynamicProperties)},ITextElement.prototype.prepareFrame=function(t){this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange)},ITextElement.prototype.createPathShape=function(t,e){var r,i,s=e.length,a="";for(r=0;r<s;r+=1)"sh"===e[r].ty&&(i=e[r].ks.k,a+=buildShapeString(i,i.i.length,!0,t));return a},ITextElement.prototype.updateDocumentData=function(t,e){this.textProperty.updateDocumentData(t,e)},ITextElement.prototype.canResizeFont=function(t){this.textProperty.canResizeFont(t)},ITextElement.prototype.setMinimumFontSize=function(t){this.textProperty.setMinimumFontSize(t)},ITextElement.prototype.applyTextPropertiesToMatrix=function(t,e,r,i,s){switch(t.ps&&e.translate(t.ps[0],t.ps[1]+t.ascent,0),e.translate(0,-t.ls,0),t.j){case 1:e.translate(t.justifyOffset+(t.boxWidth-t.lineWidths[r]),0,0);break;case 2:e.translate(t.justifyOffset+(t.boxWidth-t.lineWidths[r])/2,0,0)}e.translate(i,s,0)},ITextElement.prototype.buildColor=function(t){return"rgb("+Math.round(255*t[0])+","+Math.round(255*t[1])+","+Math.round(255*t[2])+")"},ITextElement.prototype.emptyProp=new LetterProps,ITextElement.prototype.destroy=function(){},ITextElement.prototype.validateText=function(){(this.textProperty._mdf||this.textProperty._isFirstFrame)&&(this.buildNewText(),this.textProperty._isFirstFrame=!1,this.textProperty._mdf=!1)};var emptyShapeData={shapes:[]};function SVGTextLottieElement(t,e,r){this.textSpans=[],this.renderType="svg",this.initElement(t,e,r)}function ISolidElement(t,e,r){this.initElement(t,e,r)}function NullElement(t,e,r){this.initFrame(),this.initBaseData(t,e,r),this.initFrame(),this.initTransform(t,e,r),this.initHierarchy()}function SVGRendererBase(){}function ICompElement(){}function SVGCompElement(t,e,r){this.layers=t.layers,this.supports3d=!0,this.completeLayers=!1,this.pendingElements=[],this.elements=this.layers?createSizedArray(this.layers.length):[],this.initElement(t,e,r),this.tm=t.tm?PropertyFactory.getProp(this,t.tm,0,e.frameRate,this):{_placeholder:!0}}function SVGRenderer(t,e){this.animationItem=t,this.layers=null,this.renderedFrame=-1,this.svgElement=createNS("svg");var r="";if(e&&e.title){var i=createNS("title"),s=createElementID();i.setAttribute("id",s),i.textContent=e.title,this.svgElement.appendChild(i),r+=s}if(e&&e.description){var a=createNS("desc"),n=createElementID();a.setAttribute("id",n),a.textContent=e.description,this.svgElement.appendChild(a),r+=" "+n}r&&this.svgElement.setAttribute("aria-labelledby",r);var o=createNS("defs");this.svgElement.appendChild(o);var h=createNS("g");this.svgElement.appendChild(h),this.layerElement=h,this.renderConfig={preserveAspectRatio:e&&e.preserveAspectRatio||"xMidYMid meet",imagePreserveAspectRatio:e&&e.imagePreserveAspectRatio||"xMidYMid slice",contentVisibility:e&&e.contentVisibility||"visible",progressiveLoad:e&&e.progressiveLoad||!1,hideOnTransparent:!(e&&!1===e.hideOnTransparent),viewBoxOnly:e&&e.viewBoxOnly||!1,viewBoxSize:e&&e.viewBoxSize||!1,className:e&&e.className||"",id:e&&e.id||"",focusable:e&&e.focusable,filterSize:{width:e&&e.filterSize&&e.filterSize.width||"100%",height:e&&e.filterSize&&e.filterSize.height||"100%",x:e&&e.filterSize&&e.filterSize.x||"0%",y:e&&e.filterSize&&e.filterSize.y||"0%"},width:e&&e.width,height:e&&e.height,runExpressions:!e||void 0===e.runExpressions||e.runExpressions},this.globalData={_mdf:!1,frameNum:-1,defs:o,renderConfig:this.renderConfig},this.elements=[],this.pendingElements=[],this.destroyed=!1,this.rendererType="svg"}function ShapeTransformManager(){this.sequences={},this.sequenceList=[],this.transform_key_count=0}extendPrototype([BaseElement,TransformElement,SVGBaseElement,HierarchyElement,FrameElement,RenderableDOMElement,ITextElement],SVGTextLottieElement),SVGTextLottieElement.prototype.createContent=function(){this.data.singleShape&&!this.globalData.fontManager.chars&&(this.textContainer=createNS("text"))},SVGTextLottieElement.prototype.buildTextContents=function(t){for(var e=0,r=t.length,i=[],s="";e<r;)"\r"===t[e]||""===t[e]?(i.push(s),s=""):s+=t[e],e+=1;return i.push(s),i},SVGTextLottieElement.prototype.buildShapeData=function(t,e){if(t.shapes&&t.shapes.length){var r=t.shapes[0];if(r.it){var i=r.it[r.it.length-1];i.s&&(i.s.k[0]=e,i.s.k[1]=e)}}return t},SVGTextLottieElement.prototype.buildNewText=function(){this.addDynamicProperty(this);var t,e,r=this.textProperty.currentData;this.renderedLetters=createSizedArray(r?r.l.length:0),r.fc?this.layerElement.setAttribute("fill",this.buildColor(r.fc)):this.layerElement.setAttribute("fill","rgba(0,0,0,0)"),r.sc&&(this.layerElement.setAttribute("stroke",this.buildColor(r.sc)),this.layerElement.setAttribute("stroke-width",r.sw)),this.layerElement.setAttribute("font-size",r.finalSize);var i=this.globalData.fontManager.getFontByName(r.f);if(i.fClass)this.layerElement.setAttribute("class",i.fClass);else{this.layerElement.setAttribute("font-family",i.fFamily);var s=r.fWeight,a=r.fStyle;this.layerElement.setAttribute("font-style",a),this.layerElement.setAttribute("font-weight",s)}this.layerElement.setAttribute("aria-label",r.t);var n=r.l||[],o=!!this.globalData.fontManager.chars;e=n.length;var h,l=this.mHelper,p=this.data.singleShape,f=0,c=0,m=!0,u=.001*r.tr*r.finalSize;if(!p||o||r.sz){var d,y=this.textSpans.length;for(t=0;t<e;t+=1){if(this.textSpans[t]||(this.textSpans[t]={span:null,childSpan:null,glyph:null}),!o||!p||0===t){if(h=y>t?this.textSpans[t].span:createNS(o?"g":"text"),y<=t){if(h.setAttribute("stroke-linecap","butt"),h.setAttribute("stroke-linejoin","round"),h.setAttribute("stroke-miterlimit","4"),this.textSpans[t].span=h,o){var g=createNS("g");h.appendChild(g),this.textSpans[t].childSpan=g}this.textSpans[t].span=h,this.layerElement.appendChild(h)}h.style.display="inherit"}if(l.reset(),p&&(n[t].n&&(f=-u,c+=r.yOffset,c+=m?1:0,m=!1),this.applyTextPropertiesToMatrix(r,l,n[t].line,f,c),f+=n[t].l||0,f+=u),o){var v;if(1===(d=this.globalData.fontManager.getCharData(r.finalText[t],i.fStyle,this.globalData.fontManager.getFontByName(r.f).fFamily)).t)v=new SVGCompElement(d.data,this.globalData,this);else{var b=emptyShapeData;d.data&&d.data.shapes&&(b=this.buildShapeData(d.data,r.finalSize)),v=new SVGShapeElement(b,this.globalData,this)}if(this.textSpans[t].glyph){var x=this.textSpans[t].glyph;this.textSpans[t].childSpan.removeChild(x.layerElement),x.destroy()}this.textSpans[t].glyph=v,v._debug=!0,v.prepareFrame(0),v.renderFrame(),this.textSpans[t].childSpan.appendChild(v.layerElement),1===d.t&&this.textSpans[t].childSpan.setAttribute("transform","scale("+r.finalSize/100+","+r.finalSize/100+")")}else p&&h.setAttribute("transform","translate("+l.props[12]+","+l.props[13]+")"),h.textContent=n[t].val,h.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve")}p&&h&&h.setAttribute("d","")}else{var P=this.textContainer,S="start";switch(r.j){case 1:S="end";break;case 2:S="middle";break;default:S="start"}P.setAttribute("text-anchor",S),P.setAttribute("letter-spacing",u);var E=this.buildTextContents(r.finalText);for(e=E.length,c=r.ps?r.ps[1]+r.ascent:0,t=0;t<e;t+=1)(h=this.textSpans[t].span||createNS("tspan")).textContent=E[t],h.setAttribute("x",0),h.setAttribute("y",c),h.style.display="inherit",P.appendChild(h),this.textSpans[t]||(this.textSpans[t]={span:null,glyph:null}),this.textSpans[t].span=h,c+=r.finalLineHeight;this.layerElement.appendChild(P)}for(;t<this.textSpans.length;)this.textSpans[t].span.style.display="none",t+=1;this._sizeChanged=!0},SVGTextLottieElement.prototype.sourceRectAtTime=function(){if(this.prepareFrame(this.comp.renderedFrame-this.data.st),this.renderInnerContent(),this._sizeChanged){this._sizeChanged=!1;var t=this.layerElement.getBBox();this.bbox={top:t.y,left:t.x,width:t.width,height:t.height}}return this.bbox},SVGTextLottieElement.prototype.getValue=function(){var t,e,r=this.textSpans.length;for(this.renderedFrame=this.comp.renderedFrame,t=0;t<r;t+=1)(e=this.textSpans[t].glyph)&&(e.prepareFrame(this.comp.renderedFrame-this.data.st),e._mdf&&(this._mdf=!0))},SVGTextLottieElement.prototype.renderInnerContent=function(){if(this.validateText(),(!this.data.singleShape||this._mdf)&&(this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag),this.lettersChangedFlag||this.textAnimator.lettersChangedFlag)){this._sizeChanged=!0;var t,e,r,i,s,a=this.textAnimator.renderedLetters,n=this.textProperty.currentData.l;for(e=n.length,t=0;t<e;t+=1)n[t].n||(r=a[t],i=this.textSpans[t].span,(s=this.textSpans[t].glyph)&&s.renderFrame(),r._mdf.m&&i.setAttribute("transform",r.m),r._mdf.o&&i.setAttribute("opacity",r.o),r._mdf.sw&&i.setAttribute("stroke-width",r.sw),r._mdf.sc&&i.setAttribute("stroke",r.sc),r._mdf.fc&&i.setAttribute("fill",r.fc))}},extendPrototype([IImageElement],ISolidElement),ISolidElement.prototype.createContent=function(){var t=createNS("rect");t.setAttribute("width",this.data.sw),t.setAttribute("height",this.data.sh),t.setAttribute("fill",this.data.sc),this.layerElement.appendChild(t)},NullElement.prototype.prepareFrame=function(t){this.prepareProperties(t,!0)},NullElement.prototype.renderFrame=function(){},NullElement.prototype.getBaseElement=function(){return null},NullElement.prototype.destroy=function(){},NullElement.prototype.sourceRectAtTime=function(){},NullElement.prototype.hide=function(){},extendPrototype([BaseElement,TransformElement,HierarchyElement,FrameElement],NullElement),extendPrototype([BaseRenderer],SVGRendererBase),SVGRendererBase.prototype.createNull=function(t){return new NullElement(t,this.globalData,this)},SVGRendererBase.prototype.createShape=function(t){return new SVGShapeElement(t,this.globalData,this)},SVGRendererBase.prototype.createText=function(t){return new SVGTextLottieElement(t,this.globalData,this)},SVGRendererBase.prototype.createImage=function(t){return new IImageElement(t,this.globalData,this)},SVGRendererBase.prototype.createSolid=function(t){return new ISolidElement(t,this.globalData,this)},SVGRendererBase.prototype.configAnimation=function(t){this.svgElement.setAttribute("xmlns","http://www.w3.org/2000/svg"),this.svgElement.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),this.renderConfig.viewBoxSize?this.svgElement.setAttribute("viewBox",this.renderConfig.viewBoxSize):this.svgElement.setAttribute("viewBox","0 0 "+t.w+" "+t.h),this.renderConfig.viewBoxOnly||(this.svgElement.setAttribute("width",t.w),this.svgElement.setAttribute("height",t.h),this.svgElement.style.width="100%",this.svgElement.style.height="100%",this.svgElement.style.transform="translate3d(0,0,0)",this.svgElement.style.contentVisibility=this.renderConfig.contentVisibility),this.renderConfig.width&&this.svgElement.setAttribute("width",this.renderConfig.width),this.renderConfig.height&&this.svgElement.setAttribute("height",this.renderConfig.height),this.renderConfig.className&&this.svgElement.setAttribute("class",this.renderConfig.className),this.renderConfig.id&&this.svgElement.setAttribute("id",this.renderConfig.id),void 0!==this.renderConfig.focusable&&this.svgElement.setAttribute("focusable",this.renderConfig.focusable),this.svgElement.setAttribute("preserveAspectRatio",this.renderConfig.preserveAspectRatio),this.animationItem.wrapper.appendChild(this.svgElement);var e=this.globalData.defs;this.setupGlobalData(t,e),this.globalData.progressiveLoad=this.renderConfig.progressiveLoad,this.data=t;var r=createNS("clipPath"),i=createNS("rect");i.setAttribute("width",t.w),i.setAttribute("height",t.h),i.setAttribute("x",0),i.setAttribute("y",0);var s=createElementID();r.setAttribute("id",s),r.appendChild(i),this.layerElement.setAttribute("clip-path","url("+getLocationHref()+"#"+s+")"),e.appendChild(r),this.layers=t.layers,this.elements=createSizedArray(t.layers.length)},SVGRendererBase.prototype.destroy=function(){this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),this.layerElement=null,this.globalData.defs=null;var t,e=this.layers?this.layers.length:0;for(t=0;t<e;t+=1)this.elements[t]&&this.elements[t].destroy&&this.elements[t].destroy();this.elements.length=0,this.destroyed=!0,this.animationItem=null},SVGRendererBase.prototype.updateContainerSize=function(){},SVGRendererBase.prototype.findIndexByInd=function(t){var e=0,r=this.layers.length;for(e=0;e<r;e+=1)if(this.layers[e].ind===t)return e;return-1},SVGRendererBase.prototype.buildItem=function(t){var e=this.elements;if(!e[t]&&99!==this.layers[t].ty){e[t]=!0;var r=this.createItem(this.layers[t]);if(e[t]=r,getExpressionsPlugin()&&(0===this.layers[t].ty&&this.globalData.projectInterface.registerComposition(r),r.initExpressions()),this.appendElementInPos(r,t),this.layers[t].tt){var i="tp"in this.layers[t]?this.findIndexByInd(this.layers[t].tp):t-1;if(-1===i)return;if(this.elements[i]&&!0!==this.elements[i]){var s=e[i].getMatte(this.layers[t].tt);r.setMatte(s)}else this.buildItem(i),this.addPendingElement(r)}}},SVGRendererBase.prototype.checkPendingElements=function(){for(;this.pendingElements.length;){var t=this.pendingElements.pop();if(t.checkParenting(),t.data.tt)for(var e=0,r=this.elements.length;e<r;){if(this.elements[e]===t){var i="tp"in t.data?this.findIndexByInd(t.data.tp):e-1,s=this.elements[i].getMatte(this.layers[e].tt);t.setMatte(s);break}e+=1}}},SVGRendererBase.prototype.renderFrame=function(t){if(this.renderedFrame!==t&&!this.destroyed){null===t?t=this.renderedFrame:this.renderedFrame=t,this.globalData.frameNum=t,this.globalData.frameId+=1,this.globalData.projectInterface.currentFrame=t,this.globalData._mdf=!1;var e,r=this.layers.length;for(this.completeLayers||this.checkLayers(t),e=r-1;e>=0;e-=1)(this.completeLayers||this.elements[e])&&this.elements[e].prepareFrame(t-this.layers[e].st);if(this.globalData._mdf)for(e=0;e<r;e+=1)(this.completeLayers||this.elements[e])&&this.elements[e].renderFrame()}},SVGRendererBase.prototype.appendElementInPos=function(t,e){var r=t.getBaseElement();if(r){for(var i,s=0;s<e;)this.elements[s]&&!0!==this.elements[s]&&this.elements[s].getBaseElement()&&(i=this.elements[s].getBaseElement()),s+=1;i?this.layerElement.insertBefore(r,i):this.layerElement.appendChild(r)}},SVGRendererBase.prototype.hide=function(){this.layerElement.style.display="none"},SVGRendererBase.prototype.show=function(){this.layerElement.style.display="block"},extendPrototype([BaseElement,TransformElement,HierarchyElement,FrameElement,RenderableDOMElement],ICompElement),ICompElement.prototype.initElement=function(t,e,r){this.initFrame(),this.initBaseData(t,e,r),this.initTransform(t,e,r),this.initRenderable(),this.initHierarchy(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),(this.data.xt||!e.progressiveLoad)&&this.buildAllItems(),this.hide()},ICompElement.prototype.prepareFrame=function(t){if(this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange),this.isInRange||this.data.xt){if(this.tm._placeholder)this.renderedFrame=t/this.data.sr;else{var e=this.tm.v;e===this.data.op&&(e=this.data.op-1),this.renderedFrame=e}var r,i=this.elements.length;for(this.completeLayers||this.checkLayers(this.renderedFrame),r=i-1;r>=0;r-=1)(this.completeLayers||this.elements[r])&&(this.elements[r].prepareFrame(this.renderedFrame-this.layers[r].st),this.elements[r]._mdf&&(this._mdf=!0))}},ICompElement.prototype.renderInnerContent=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)(this.completeLayers||this.elements[t])&&this.elements[t].renderFrame()},ICompElement.prototype.setElements=function(t){this.elements=t},ICompElement.prototype.getElements=function(){return this.elements},ICompElement.prototype.destroyElements=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)this.elements[t]&&this.elements[t].destroy()},ICompElement.prototype.destroy=function(){this.destroyElements(),this.destroyBaseElement()},extendPrototype([SVGRendererBase,ICompElement,SVGBaseElement],SVGCompElement),SVGCompElement.prototype.createComp=function(t){return new SVGCompElement(t,this.globalData,this)},extendPrototype([SVGRendererBase],SVGRenderer),SVGRenderer.prototype.createComp=function(t){return new SVGCompElement(t,this.globalData,this)},ShapeTransformManager.prototype={addTransformSequence:function(t){var e,r=t.length,i="_";for(e=0;e<r;e+=1)i+=t[e].transform.key+"_";var s=this.sequences[i];return s||(s={transforms:[].concat(t),finalTransform:new Matrix,_mdf:!1},this.sequences[i]=s,this.sequenceList.push(s)),s},processSequence:function(t,e){for(var r=0,i=t.transforms.length,s=e;r<i&&!e;){if(t.transforms[r].transform.mProps._mdf){s=!0;break}r+=1}if(s)for(t.finalTransform.reset(),r=i-1;r>=0;r-=1)t.finalTransform.multiply(t.transforms[r].transform.mProps.v);t._mdf=s},processSequences:function(t){var e,r=this.sequenceList.length;for(e=0;e<r;e+=1)this.processSequence(this.sequenceList[e],t)},getNewKey:function(){return this.transform_key_count+=1,"_"+this.transform_key_count}};var lumaLoader=function(){var t="__lottie_element_luma_buffer",e=null,r=null,i=null;function s(){var s,a,n;e||(s=createNS("svg"),a=createNS("filter"),n=createNS("feColorMatrix"),a.setAttribute("id",t),n.setAttribute("type","matrix"),n.setAttribute("color-interpolation-filters","sRGB"),n.setAttribute("values","0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"),a.appendChild(n),s.appendChild(a),s.setAttribute("id",t+"_svg"),featureSupport.svgLumaHidden&&(s.style.display="none"),i=s,document.body.appendChild(i),e=createTag("canvas"),(r=e.getContext("2d")).filter="url(#"+t+")",r.fillStyle="rgba(0,0,0,0)",r.fillRect(0,0,1,1))}return{load:s,get:function(i){return e||s(),e.width=i.width,e.height=i.height,r.filter="url(#"+t+")",e}}};function createCanvas(t,e){if(featureSupport.offscreenCanvas)return new OffscreenCanvas(t,e);var r=createTag("canvas");return r.width=t,r.height=e,r}var assetLoader={loadLumaCanvas:lumaLoader.load,getLumaCanvas:lumaLoader.get,createCanvas:createCanvas},registeredEffects={};function CVEffects(t){var e,r,i=t.data.ef?t.data.ef.length:0;for(this.filters=[],e=0;e<i;e+=1){r=null;var s=t.data.ef[e].ty;if(registeredEffects[s])r=new(0,registeredEffects[s].effect)(t.effectsManager.effectElements[e],t);r&&this.filters.push(r)}this.filters.length&&t.addRenderableComponent(this)}function registerEffect(t,e){registeredEffects[t]={effect:e}}function CVMaskElement(t,e){this.data=t,this.element=e,this.masksProperties=this.data.masksProperties||[],this.viewData=createSizedArray(this.masksProperties.length);var r,i=this.masksProperties.length,s=!1;for(r=0;r<i;r+=1)"n"!==this.masksProperties[r].mode&&(s=!0),this.viewData[r]=ShapePropertyFactory.getShapeProp(this.element,this.masksProperties[r],3);this.hasMasks=s,s&&this.element.addRenderableComponent(this)}function CVBaseElement(){}CVEffects.prototype.renderFrame=function(t){var e,r=this.filters.length;for(e=0;e<r;e+=1)this.filters[e].renderFrame(t)},CVEffects.prototype.getEffects=function(t){var e,r=this.filters.length,i=[];for(e=0;e<r;e+=1)this.filters[e].type===t&&i.push(this.filters[e]);return i},CVMaskElement.prototype.renderFrame=function(){if(this.hasMasks){var t,e,r,i,s=this.element.finalTransform.mat,a=this.element.canvasContext,n=this.masksProperties.length;for(a.beginPath(),t=0;t<n;t+=1)if("n"!==this.masksProperties[t].mode){this.masksProperties[t].inv&&(a.moveTo(0,0),a.lineTo(this.element.globalData.compSize.w,0),a.lineTo(this.element.globalData.compSize.w,this.element.globalData.compSize.h),a.lineTo(0,this.element.globalData.compSize.h),a.lineTo(0,0)),i=this.viewData[t].v,e=s.applyToPointArray(i.v[0][0],i.v[0][1],0),a.moveTo(e[0],e[1]);var o,h=i._length;for(o=1;o<h;o+=1)r=s.applyToTriplePoints(i.o[o-1],i.i[o],i.v[o]),a.bezierCurveTo(r[0],r[1],r[2],r[3],r[4],r[5]);r=s.applyToTriplePoints(i.o[o-1],i.i[0],i.v[0]),a.bezierCurveTo(r[0],r[1],r[2],r[3],r[4],r[5])}this.element.globalData.renderer.save(!0),a.clip()}},CVMaskElement.prototype.getMaskProperty=MaskElement.prototype.getMaskProperty,CVMaskElement.prototype.destroy=function(){this.element=null};var operationsMap={1:"source-in",2:"source-out",3:"source-in",4:"source-out"};function CVShapeData(t,e,r,i){this.styledShapes=[],this.tr=[0,0,0,0,0,0];var s=4;"rc"===e.ty?s=5:"el"===e.ty?s=6:"sr"===e.ty&&(s=7),this.sh=ShapePropertyFactory.getShapeProp(t,e,s,t);var a,n,o=r.length;for(a=0;a<o;a+=1)r[a].closed||(n={transforms:i.addTransformSequence(r[a].transforms),trNodes:[]},this.styledShapes.push(n),r[a].elements.push(n))}function CVShapeElement(t,e,r){this.shapes=[],this.shapesData=t.shapes,this.stylesList=[],this.itemsData=[],this.prevViewData=[],this.shapeModifiers=[],this.processedElements=[],this.transformsManager=new ShapeTransformManager,this.initElement(t,e,r)}function CVTextElement(t,e,r){this.textSpans=[],this.yOffset=0,this.fillColorAnim=!1,this.strokeColorAnim=!1,this.strokeWidthAnim=!1,this.stroke=!1,this.fill=!1,this.justifyOffset=0,this.currentRender=null,this.renderType="canvas",this.values={fill:"rgba(0,0,0,0)",stroke:"rgba(0,0,0,0)",sWidth:0,fValue:""},this.initElement(t,e,r)}function CVImageElement(t,e,r){this.assetData=e.getAssetData(t.refId),this.img=e.imageLoader.getAsset(this.assetData),this.initElement(t,e,r)}function CVSolidElement(t,e,r){this.initElement(t,e,r)}function CanvasRendererBase(){}function CanvasContext(){this.opacity=-1,this.transform=createTypedArray("float32",16),this.fillStyle="",this.strokeStyle="",this.lineWidth="",this.lineCap="",this.lineJoin="",this.miterLimit="",this.id=Math.random()}function CVContextData(){this.stack=[],this.cArrPos=0,this.cTr=new Matrix;var t;for(t=0;t<15;t+=1){var e=new CanvasContext;this.stack[t]=e}this._length=15,this.nativeContext=null,this.transformMat=new Matrix,this.currentOpacity=1,this.currentFillStyle="",this.appliedFillStyle="",this.currentStrokeStyle="",this.appliedStrokeStyle="",this.currentLineWidth="",this.appliedLineWidth="",this.currentLineCap="",this.appliedLineCap="",this.currentLineJoin="",this.appliedLineJoin="",this.appliedMiterLimit="",this.currentMiterLimit=""}function CVCompElement(t,e,r){this.completeLayers=!1,this.layers=t.layers,this.pendingElements=[],this.elements=createSizedArray(this.layers.length),this.initElement(t,e,r),this.tm=t.tm?PropertyFactory.getProp(this,t.tm,0,e.frameRate,this):{_placeholder:!0}}function CanvasRenderer(t,e){this.animationItem=t,this.renderConfig={clearCanvas:!e||void 0===e.clearCanvas||e.clearCanvas,context:e&&e.context||null,progressiveLoad:e&&e.progressiveLoad||!1,preserveAspectRatio:e&&e.preserveAspectRatio||"xMidYMid meet",imagePreserveAspectRatio:e&&e.imagePreserveAspectRatio||"xMidYMid slice",contentVisibility:e&&e.contentVisibility||"visible",className:e&&e.className||"",id:e&&e.id||"",runExpressions:!e||void 0===e.runExpressions||e.runExpressions},this.renderConfig.dpr=e&&e.dpr||1,this.animationItem.wrapper&&(this.renderConfig.dpr=e&&e.dpr||window.devicePixelRatio||1),this.renderedFrame=-1,this.globalData={frameNum:-1,_mdf:!1,renderConfig:this.renderConfig,currentGlobalAlpha:-1},this.contextData=new CVContextData,this.elements=[],this.pendingElements=[],this.transformMat=new Matrix,this.completeLayers=!1,this.rendererType="canvas",this.renderConfig.clearCanvas&&(this.ctxTransform=this.contextData.transform.bind(this.contextData),this.ctxOpacity=this.contextData.opacity.bind(this.contextData),this.ctxFillStyle=this.contextData.fillStyle.bind(this.contextData),this.ctxStrokeStyle=this.contextData.strokeStyle.bind(this.contextData),this.ctxLineWidth=this.contextData.lineWidth.bind(this.contextData),this.ctxLineCap=this.contextData.lineCap.bind(this.contextData),this.ctxLineJoin=this.contextData.lineJoin.bind(this.contextData),this.ctxMiterLimit=this.contextData.miterLimit.bind(this.contextData),this.ctxFill=this.contextData.fill.bind(this.contextData),this.ctxFillRect=this.contextData.fillRect.bind(this.contextData),this.ctxStroke=this.contextData.stroke.bind(this.contextData),this.save=this.contextData.save.bind(this.contextData))}function HBaseElement(){}function HSolidElement(t,e,r){this.initElement(t,e,r)}function HShapeElement(t,e,r){this.shapes=[],this.shapesData=t.shapes,this.stylesList=[],this.shapeModifiers=[],this.itemsData=[],this.processedElements=[],this.animatedContents=[],this.shapesContainer=createNS("g"),this.initElement(t,e,r),this.prevViewData=[],this.currentBBox={x:999999,y:-999999,h:0,w:0}}function HTextElement(t,e,r){this.textSpans=[],this.textPaths=[],this.currentBBox={x:999999,y:-999999,h:0,w:0},this.renderType="svg",this.isMasked=!1,this.initElement(t,e,r)}function HCameraElement(t,e,r){this.initFrame(),this.initBaseData(t,e,r),this.initHierarchy();var i=PropertyFactory.getProp;if(this.pe=i(this,t.pe,0,0,this),t.ks.p.s?(this.px=i(this,t.ks.p.x,1,0,this),this.py=i(this,t.ks.p.y,1,0,this),this.pz=i(this,t.ks.p.z,1,0,this)):this.p=i(this,t.ks.p,1,0,this),t.ks.a&&(this.a=i(this,t.ks.a,1,0,this)),t.ks.or.k.length&&t.ks.or.k[0].to){var s,a=t.ks.or.k.length;for(s=0;s<a;s+=1)t.ks.or.k[s].to=null,t.ks.or.k[s].ti=null}this.or=i(this,t.ks.or,1,degToRads,this),this.or.sh=!0,this.rx=i(this,t.ks.rx,0,degToRads,this),this.ry=i(this,t.ks.ry,0,degToRads,this),this.rz=i(this,t.ks.rz,0,degToRads,this),this.mat=new Matrix,this._prevMat=new Matrix,this._isFirstFrame=!0,this.finalTransform={mProp:this}}function HImageElement(t,e,r){this.assetData=e.getAssetData(t.refId),this.initElement(t,e,r)}function HybridRendererBase(t,e){this.animationItem=t,this.layers=null,this.renderedFrame=-1,this.renderConfig={className:e&&e.className||"",imagePreserveAspectRatio:e&&e.imagePreserveAspectRatio||"xMidYMid slice",hideOnTransparent:!(e&&!1===e.hideOnTransparent),filterSize:{width:e&&e.filterSize&&e.filterSize.width||"400%",height:e&&e.filterSize&&e.filterSize.height||"400%",x:e&&e.filterSize&&e.filterSize.x||"-100%",y:e&&e.filterSize&&e.filterSize.y||"-100%"}},this.globalData={_mdf:!1,frameNum:-1,renderConfig:this.renderConfig},this.pendingElements=[],this.elements=[],this.threeDElements=[],this.destroyed=!1,this.camera=null,this.supports3d=!0,this.rendererType="html"}function HCompElement(t,e,r){this.layers=t.layers,this.supports3d=!t.hasMask,this.completeLayers=!1,this.pendingElements=[],this.elements=this.layers?createSizedArray(this.layers.length):[],this.initElement(t,e,r),this.tm=t.tm?PropertyFactory.getProp(this,t.tm,0,e.frameRate,this):{_placeholder:!0}}function HybridRenderer(t,e){this.animationItem=t,this.layers=null,this.renderedFrame=-1,this.renderConfig={className:e&&e.className||"",imagePreserveAspectRatio:e&&e.imagePreserveAspectRatio||"xMidYMid slice",hideOnTransparent:!(e&&!1===e.hideOnTransparent),filterSize:{width:e&&e.filterSize&&e.filterSize.width||"400%",height:e&&e.filterSize&&e.filterSize.height||"400%",x:e&&e.filterSize&&e.filterSize.x||"-100%",y:e&&e.filterSize&&e.filterSize.y||"-100%"},runExpressions:!e||void 0===e.runExpressions||e.runExpressions},this.globalData={_mdf:!1,frameNum:-1,renderConfig:this.renderConfig},this.pendingElements=[],this.elements=[],this.threeDElements=[],this.destroyed=!1,this.camera=null,this.supports3d=!0,this.rendererType="html"}CVBaseElement.prototype={createElements:function(){},initRendererElement:function(){},createContainerElements:function(){if(this.data.tt>=1){this.buffers=[];var t=this.globalData.canvasContext,e=assetLoader.createCanvas(t.canvas.width,t.canvas.height);this.buffers.push(e);var r=assetLoader.createCanvas(t.canvas.width,t.canvas.height);this.buffers.push(r),this.data.tt>=3&&!document._isProxy&&assetLoader.loadLumaCanvas()}this.canvasContext=this.globalData.canvasContext,this.transformCanvas=this.globalData.transformCanvas,this.renderableEffectsManager=new CVEffects(this),this.searchEffectTransforms()},createContent:function(){},setBlendMode:function(){var t=this.globalData;if(t.blendMode!==this.data.bm){t.blendMode=this.data.bm;var e=getBlendMode(this.data.bm);t.canvasContext.globalCompositeOperation=e}},createRenderableComponents:function(){this.maskManager=new CVMaskElement(this.data,this),this.transformEffects=this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT)},hideElement:function(){!this.hidden&&(!this.isInRange||this.isTransparent)&&(this.hidden=!0)},showElement:function(){this.isInRange&&!this.isTransparent&&(this.hidden=!1,this._isFirstFrame=!0,this.maskManager._isFirstFrame=!0)},clearCanvas:function(t){t.clearRect(this.transformCanvas.tx,this.transformCanvas.ty,this.transformCanvas.w*this.transformCanvas.sx,this.transformCanvas.h*this.transformCanvas.sy)},prepareLayer:function(){if(this.data.tt>=1){var t=this.buffers[0].getContext("2d");this.clearCanvas(t),t.drawImage(this.canvasContext.canvas,0,0),this.currentTransform=this.canvasContext.getTransform(),this.canvasContext.setTransform(1,0,0,1,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.setTransform(this.currentTransform)}},exitLayer:function(){if(this.data.tt>=1){var t=this.buffers[1],e=t.getContext("2d");if(this.clearCanvas(e),e.drawImage(this.canvasContext.canvas,0,0),this.canvasContext.setTransform(1,0,0,1,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.setTransform(this.currentTransform),this.comp.getElementById("tp"in this.data?this.data.tp:this.data.ind-1).renderFrame(!0),this.canvasContext.setTransform(1,0,0,1,0,0),this.data.tt>=3&&!document._isProxy){var r=assetLoader.getLumaCanvas(this.canvasContext.canvas);r.getContext("2d").drawImage(this.canvasContext.canvas,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.drawImage(r,0,0)}this.canvasContext.globalCompositeOperation=operationsMap[this.data.tt],this.canvasContext.drawImage(t,0,0),this.canvasContext.globalCompositeOperation="destination-over",this.canvasContext.drawImage(this.buffers[0],0,0),this.canvasContext.setTransform(this.currentTransform),this.canvasContext.globalCompositeOperation="source-over"}},renderFrame:function(t){if(!this.hidden&&!this.data.hd&&(1!==this.data.td||t)){this.renderTransform(),this.renderRenderable(),this.renderLocalTransform(),this.setBlendMode();var e=0===this.data.ty;this.prepareLayer(),this.globalData.renderer.save(e),this.globalData.renderer.ctxTransform(this.finalTransform.localMat.props),this.globalData.renderer.ctxOpacity(this.finalTransform.localOpacity),this.renderInnerContent(),this.globalData.renderer.restore(e),this.exitLayer(),this.maskManager.hasMasks&&this.globalData.renderer.restore(!0),this._isFirstFrame&&(this._isFirstFrame=!1)}},destroy:function(){this.canvasContext=null,this.data=null,this.globalData=null,this.maskManager.destroy()},mHelper:new Matrix},CVBaseElement.prototype.hide=CVBaseElement.prototype.hideElement,CVBaseElement.prototype.show=CVBaseElement.prototype.showElement,CVShapeData.prototype.setAsAnimated=SVGShapeData.prototype.setAsAnimated,extendPrototype([BaseElement,TransformElement,CVBaseElement,IShapeElement,HierarchyElement,FrameElement,RenderableElement],CVShapeElement),CVShapeElement.prototype.initElement=RenderableDOMElement.prototype.initElement,CVShapeElement.prototype.transformHelper={opacity:1,_opMdf:!1},CVShapeElement.prototype.dashResetter=[],CVShapeElement.prototype.createContent=function(){this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[])},CVShapeElement.prototype.createStyleElement=function(t,e){var r={data:t,type:t.ty,preTransforms:this.transformsManager.addTransformSequence(e),transforms:[],elements:[],closed:!0===t.hd},i={};if("fl"===t.ty||"st"===t.ty?(i.c=PropertyFactory.getProp(this,t.c,1,255,this),i.c.k||(r.co="rgb("+bmFloor(i.c.v[0])+","+bmFloor(i.c.v[1])+","+bmFloor(i.c.v[2])+")")):("gf"===t.ty||"gs"===t.ty)&&(i.s=PropertyFactory.getProp(this,t.s,1,null,this),i.e=PropertyFactory.getProp(this,t.e,1,null,this),i.h=PropertyFactory.getProp(this,t.h||{k:0},0,.01,this),i.a=PropertyFactory.getProp(this,t.a||{k:0},0,degToRads,this),i.g=new GradientProperty(this,t.g,this)),i.o=PropertyFactory.getProp(this,t.o,0,.01,this),"st"===t.ty||"gs"===t.ty){if(r.lc=lineCapEnum[t.lc||2],r.lj=lineJoinEnum[t.lj||2],1==t.lj&&(r.ml=t.ml),i.w=PropertyFactory.getProp(this,t.w,0,null,this),i.w.k||(r.wi=i.w.v),t.d){var s=new DashProperty(this,t.d,"canvas",this);i.d=s,i.d.k||(r.da=i.d.dashArray,r.do=i.d.dashoffset[0])}}else r.r=2===t.r?"evenodd":"nonzero";return this.stylesList.push(r),i.style=r,i},CVShapeElement.prototype.createGroupElement=function(){return{it:[],prevViewData:[]}},CVShapeElement.prototype.createTransformElement=function(t){return{transform:{opacity:1,_opMdf:!1,key:this.transformsManager.getNewKey(),op:PropertyFactory.getProp(this,t.o,0,.01,this),mProps:TransformPropertyFactory.getTransformProperty(this,t,this)}}},CVShapeElement.prototype.createShapeElement=function(t){var e=new CVShapeData(this,t,this.stylesList,this.transformsManager);return this.shapes.push(e),this.addShapeToModifiers(e),e},CVShapeElement.prototype.reloadShapes=function(){this._isFirstFrame=!0;var t,e=this.itemsData.length;for(t=0;t<e;t+=1)this.prevViewData[t]=this.itemsData[t];for(this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[]),e=this.dynamicProperties.length,t=0;t<e;t+=1)this.dynamicProperties[t].getValue();this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame)},CVShapeElement.prototype.addTransformToStyleList=function(t){var e,r=this.stylesList.length;for(e=0;e<r;e+=1)this.stylesList[e].closed||this.stylesList[e].transforms.push(t)},CVShapeElement.prototype.removeTransformFromStyleList=function(){var t,e=this.stylesList.length;for(t=0;t<e;t+=1)this.stylesList[t].closed||this.stylesList[t].transforms.pop()},CVShapeElement.prototype.closeStyles=function(t){var e,r=t.length;for(e=0;e<r;e+=1)t[e].closed=!0},CVShapeElement.prototype.searchShapes=function(t,e,r,i,s){var a,n,o,h,l,p,f=t.length-1,c=[],m=[],u=[].concat(s);for(a=f;a>=0;a-=1){if((h=this.searchProcessedElement(t[a]))?e[a]=r[h-1]:t[a]._shouldRender=i,"fl"===t[a].ty||"st"===t[a].ty||"gf"===t[a].ty||"gs"===t[a].ty)h?e[a].style.closed=!1:e[a]=this.createStyleElement(t[a],u),c.push(e[a].style);else if("gr"===t[a].ty){if(h)for(o=e[a].it.length,n=0;n<o;n+=1)e[a].prevViewData[n]=e[a].it[n];else e[a]=this.createGroupElement(t[a]);this.searchShapes(t[a].it,e[a].it,e[a].prevViewData,i,u)}else"tr"===t[a].ty?(h||(p=this.createTransformElement(t[a]),e[a]=p),u.push(e[a]),this.addTransformToStyleList(e[a])):"sh"===t[a].ty||"rc"===t[a].ty||"el"===t[a].ty||"sr"===t[a].ty?h||(e[a]=this.createShapeElement(t[a])):"tm"===t[a].ty||"rd"===t[a].ty||"pb"===t[a].ty||"zz"===t[a].ty||"op"===t[a].ty?(h?(l=e[a]).closed=!1:((l=ShapeModifiers.getModifier(t[a].ty)).init(this,t[a]),e[a]=l,this.shapeModifiers.push(l)),m.push(l)):"rp"===t[a].ty&&(h?(l=e[a]).closed=!0:(l=ShapeModifiers.getModifier(t[a].ty),e[a]=l,l.init(this,t,a,e),this.shapeModifiers.push(l),i=!1),m.push(l));this.addProcessedElement(t[a],a+1)}for(this.removeTransformFromStyleList(),this.closeStyles(c),f=m.length,a=0;a<f;a+=1)m[a].closed=!0},CVShapeElement.prototype.renderInnerContent=function(){this.transformHelper.opacity=1,this.transformHelper._opMdf=!1,this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame),this.renderShape(this.transformHelper,this.shapesData,this.itemsData,!0)},CVShapeElement.prototype.renderShapeTransform=function(t,e){(t._opMdf||e.op._mdf||this._isFirstFrame)&&(e.opacity=t.opacity,e.opacity*=e.op.v,e._opMdf=!0)},CVShapeElement.prototype.drawLayer=function(){var t,e,r,i,s,a,n,o,h,l=this.stylesList.length,p=this.globalData.renderer,f=this.globalData.canvasContext;for(t=0;t<l;t+=1)if(("st"!==(o=(h=this.stylesList[t]).type)&&"gs"!==o||0!==h.wi)&&h.data._shouldRender&&0!==h.coOp&&0!==this.globalData.currentGlobalAlpha){for(p.save(),a=h.elements,"st"===o||"gs"===o?(p.ctxStrokeStyle("st"===o?h.co:h.grd),p.ctxLineWidth(h.wi),p.ctxLineCap(h.lc),p.ctxLineJoin(h.lj),p.ctxMiterLimit(h.ml||0)):p.ctxFillStyle("fl"===o?h.co:h.grd),p.ctxOpacity(h.coOp),"st"!==o&&"gs"!==o&&f.beginPath(),p.ctxTransform(h.preTransforms.finalTransform.props),r=a.length,e=0;e<r;e+=1){for(("st"===o||"gs"===o)&&(f.beginPath(),h.da&&(f.setLineDash(h.da),f.lineDashOffset=h.do)),s=(n=a[e].trNodes).length,i=0;i<s;i+=1)"m"===n[i].t?f.moveTo(n[i].p[0],n[i].p[1]):"c"===n[i].t?f.bezierCurveTo(n[i].pts[0],n[i].pts[1],n[i].pts[2],n[i].pts[3],n[i].pts[4],n[i].pts[5]):f.closePath();("st"===o||"gs"===o)&&(p.ctxStroke(),h.da&&f.setLineDash(this.dashResetter))}"st"!==o&&"gs"!==o&&this.globalData.renderer.ctxFill(h.r),p.restore()}},CVShapeElement.prototype.renderShape=function(t,e,r,i){var s,a;for(a=t,s=e.length-1;s>=0;s-=1)"tr"===e[s].ty?(a=r[s].transform,this.renderShapeTransform(t,a)):"sh"===e[s].ty||"el"===e[s].ty||"rc"===e[s].ty||"sr"===e[s].ty?this.renderPath(e[s],r[s]):"fl"===e[s].ty?this.renderFill(e[s],r[s],a):"st"===e[s].ty?this.renderStroke(e[s],r[s],a):"gf"===e[s].ty||"gs"===e[s].ty?this.renderGradientFill(e[s],r[s],a):"gr"===e[s].ty?this.renderShape(a,e[s].it,r[s].it):e[s].ty;i&&this.drawLayer()},CVShapeElement.prototype.renderStyledShape=function(t,e){if(this._isFirstFrame||e._mdf||t.transforms._mdf){var r,i,s,a=t.trNodes,n=e.paths,o=n._length;a.length=0;var h=t.transforms.finalTransform;for(s=0;s<o;s+=1){var l=n.shapes[s];if(l&&l.v){for(i=l._length,r=1;r<i;r+=1)1===r&&a.push({t:"m",p:h.applyToPointArray(l.v[0][0],l.v[0][1],0)}),a.push({t:"c",pts:h.applyToTriplePoints(l.o[r-1],l.i[r],l.v[r])});1===i&&a.push({t:"m",p:h.applyToPointArray(l.v[0][0],l.v[0][1],0)}),l.c&&i&&(a.push({t:"c",pts:h.applyToTriplePoints(l.o[r-1],l.i[0],l.v[0])}),a.push({t:"z"}))}}t.trNodes=a}},CVShapeElement.prototype.renderPath=function(t,e){if(!0!==t.hd&&t._shouldRender){var r,i=e.styledShapes.length;for(r=0;r<i;r+=1)this.renderStyledShape(e.styledShapes[r],e.sh)}},CVShapeElement.prototype.renderFill=function(t,e,r){var i=e.style;(e.c._mdf||this._isFirstFrame)&&(i.co="rgb("+bmFloor(e.c.v[0])+","+bmFloor(e.c.v[1])+","+bmFloor(e.c.v[2])+")"),(e.o._mdf||r._opMdf||this._isFirstFrame)&&(i.coOp=e.o.v*r.opacity)},CVShapeElement.prototype.renderGradientFill=function(t,e,r){var i,s=e.style;if(!s.grd||e.g._mdf||e.s._mdf||e.e._mdf||1!==t.t&&(e.h._mdf||e.a._mdf)){var a=this.globalData.canvasContext,n=e.s.v,o=e.e.v;if(1===t.t)i=a.createLinearGradient(n[0],n[1],o[0],o[1]);else{var h=Math.sqrt(Math.pow(n[0]-o[0],2)+Math.pow(n[1]-o[1],2)),l=Math.atan2(o[1]-n[1],o[0]-n[0]),p=e.h.v;p>=1?p=.99:p<=-1&&(p=-.99);var f=h*p,c=Math.cos(l+e.a.v)*f+n[0],m=Math.sin(l+e.a.v)*f+n[1];i=a.createRadialGradient(c,m,0,n[0],n[1],h)}var u,d=t.g.p,y=e.g.c,g=1;for(u=0;u<d;u+=1)e.g._hasOpacity&&e.g._collapsable&&(g=e.g.o[2*u+1]),i.addColorStop(y[4*u]/100,"rgba("+y[4*u+1]+","+y[4*u+2]+","+y[4*u+3]+","+g+")");s.grd=i}s.coOp=e.o.v*r.opacity},CVShapeElement.prototype.renderStroke=function(t,e,r){var i=e.style,s=e.d;s&&(s._mdf||this._isFirstFrame)&&(i.da=s.dashArray,i.do=s.dashoffset[0]),(e.c._mdf||this._isFirstFrame)&&(i.co="rgb("+bmFloor(e.c.v[0])+","+bmFloor(e.c.v[1])+","+bmFloor(e.c.v[2])+")"),(e.o._mdf||r._opMdf||this._isFirstFrame)&&(i.coOp=e.o.v*r.opacity),(e.w._mdf||this._isFirstFrame)&&(i.wi=e.w.v)},CVShapeElement.prototype.destroy=function(){this.shapesData=null,this.globalData=null,this.canvasContext=null,this.stylesList.length=0,this.itemsData.length=0},extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement,ITextElement],CVTextElement),CVTextElement.prototype.tHelper=createTag("canvas").getContext("2d"),CVTextElement.prototype.buildNewText=function(){var t=this.textProperty.currentData;this.renderedLetters=createSizedArray(t.l?t.l.length:0);var e=!1;t.fc?(e=!0,this.values.fill=this.buildColor(t.fc)):this.values.fill="rgba(0,0,0,0)",this.fill=e;var r=!1;t.sc&&(r=!0,this.values.stroke=this.buildColor(t.sc),this.values.sWidth=t.sw);var i,s,a=this.globalData.fontManager.getFontByName(t.f),n=t.l,o=this.mHelper;this.stroke=r,this.values.fValue=t.finalSize+"px "+this.globalData.fontManager.getFontByName(t.f).fFamily,s=t.finalText.length;var h,l,p,f,c,m,u,d,y,g,v=this.data.singleShape,b=.001*t.tr*t.finalSize,x=0,P=0,S=!0,E=0;for(i=0;i<s;i+=1){l=(h=this.globalData.fontManager.getCharData(t.finalText[i],a.fStyle,this.globalData.fontManager.getFontByName(t.f).fFamily))&&h.data||{},o.reset(),v&&n[i].n&&(x=-b,P+=t.yOffset,P+=S?1:0,S=!1),u=(c=l.shapes?l.shapes[0].it:[]).length,o.scale(t.finalSize/100,t.finalSize/100),v&&this.applyTextPropertiesToMatrix(t,o,n[i].line,x,P),y=createSizedArray(u-1);var C=0;for(m=0;m<u;m+=1)if("sh"===c[m].ty){for(f=c[m].ks.k.i.length,d=c[m].ks.k,g=[],p=1;p<f;p+=1)1===p&&g.push(o.applyToX(d.v[0][0],d.v[0][1],0),o.applyToY(d.v[0][0],d.v[0][1],0)),g.push(o.applyToX(d.o[p-1][0],d.o[p-1][1],0),o.applyToY(d.o[p-1][0],d.o[p-1][1],0),o.applyToX(d.i[p][0],d.i[p][1],0),o.applyToY(d.i[p][0],d.i[p][1],0),o.applyToX(d.v[p][0],d.v[p][1],0),o.applyToY(d.v[p][0],d.v[p][1],0));g.push(o.applyToX(d.o[p-1][0],d.o[p-1][1],0),o.applyToY(d.o[p-1][0],d.o[p-1][1],0),o.applyToX(d.i[0][0],d.i[0][1],0),o.applyToY(d.i[0][0],d.i[0][1],0),o.applyToX(d.v[0][0],d.v[0][1],0),o.applyToY(d.v[0][0],d.v[0][1],0)),y[C]=g,C+=1}v&&(x+=n[i].l,x+=b),this.textSpans[E]?this.textSpans[E].elem=y:this.textSpans[E]={elem:y},E+=1}},CVTextElement.prototype.renderInnerContent=function(){this.validateText(),this.canvasContext.font=this.values.fValue,this.globalData.renderer.ctxLineCap("butt"),this.globalData.renderer.ctxLineJoin("miter"),this.globalData.renderer.ctxMiterLimit(4),this.data.singleShape||this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag);var t,e,r,i,s,a,n=this.textAnimator.renderedLetters,o=this.textProperty.currentData.l;e=o.length;var h,l,p,f=null,c=null,m=null,u=this.globalData.renderer;for(t=0;t<e;t+=1)if(!o[t].n){if((h=n[t])&&(u.save(),u.ctxTransform(h.p),u.ctxOpacity(h.o)),this.fill){for(h&&h.fc?f!==h.fc&&(u.ctxFillStyle(h.fc),f=h.fc):f!==this.values.fill&&(f=this.values.fill,u.ctxFillStyle(this.values.fill)),i=(l=this.textSpans[t].elem).length,this.globalData.canvasContext.beginPath(),r=0;r<i;r+=1)for(a=(p=l[r]).length,this.globalData.canvasContext.moveTo(p[0],p[1]),s=2;s<a;s+=6)this.globalData.canvasContext.bezierCurveTo(p[s],p[s+1],p[s+2],p[s+3],p[s+4],p[s+5]);this.globalData.canvasContext.closePath(),u.ctxFill()}if(this.stroke){for(h&&h.sw?m!==h.sw&&(m=h.sw,u.ctxLineWidth(h.sw)):m!==this.values.sWidth&&(m=this.values.sWidth,u.ctxLineWidth(this.values.sWidth)),h&&h.sc?c!==h.sc&&(c=h.sc,u.ctxStrokeStyle(h.sc)):c!==this.values.stroke&&(c=this.values.stroke,u.ctxStrokeStyle(this.values.stroke)),i=(l=this.textSpans[t].elem).length,this.globalData.canvasContext.beginPath(),r=0;r<i;r+=1)for(a=(p=l[r]).length,this.globalData.canvasContext.moveTo(p[0],p[1]),s=2;s<a;s+=6)this.globalData.canvasContext.bezierCurveTo(p[s],p[s+1],p[s+2],p[s+3],p[s+4],p[s+5]);this.globalData.canvasContext.closePath(),u.ctxStroke()}h&&this.globalData.renderer.restore()}},extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement],CVImageElement),CVImageElement.prototype.initElement=SVGShapeElement.prototype.initElement,CVImageElement.prototype.prepareFrame=IImageElement.prototype.prepareFrame,CVImageElement.prototype.createContent=function(){if(this.img.width&&(this.assetData.w!==this.img.width||this.assetData.h!==this.img.height)){var t=createTag("canvas");t.width=this.assetData.w,t.height=this.assetData.h;var e,r,i=t.getContext("2d"),s=this.img.width,a=this.img.height,n=s/a,o=this.assetData.w/this.assetData.h,h=this.assetData.pr||this.globalData.renderConfig.imagePreserveAspectRatio;n>o&&"xMidYMid slice"===h||n<o&&"xMidYMid slice"!==h?e=(r=a)*o:r=(e=s)/o,i.drawImage(this.img,(s-e)/2,(a-r)/2,e,r,0,0,this.assetData.w,this.assetData.h),this.img=t}},CVImageElement.prototype.renderInnerContent=function(){this.canvasContext.drawImage(this.img,0,0)},CVImageElement.prototype.destroy=function(){this.img=null},extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement],CVSolidElement),CVSolidElement.prototype.initElement=SVGShapeElement.prototype.initElement,CVSolidElement.prototype.prepareFrame=IImageElement.prototype.prepareFrame,CVSolidElement.prototype.renderInnerContent=function(){this.globalData.renderer.ctxFillStyle(this.data.sc),this.globalData.renderer.ctxFillRect(0,0,this.data.sw,this.data.sh)},extendPrototype([BaseRenderer],CanvasRendererBase),CanvasRendererBase.prototype.createShape=function(t){return new CVShapeElement(t,this.globalData,this)},CanvasRendererBase.prototype.createText=function(t){return new CVTextElement(t,this.globalData,this)},CanvasRendererBase.prototype.createImage=function(t){return new CVImageElement(t,this.globalData,this)},CanvasRendererBase.prototype.createSolid=function(t){return new CVSolidElement(t,this.globalData,this)},CanvasRendererBase.prototype.createNull=SVGRenderer.prototype.createNull,CanvasRendererBase.prototype.ctxTransform=function(t){1===t[0]&&0===t[1]&&0===t[4]&&1===t[5]&&0===t[12]&&0===t[13]||this.canvasContext.transform(t[0],t[1],t[4],t[5],t[12],t[13])},CanvasRendererBase.prototype.ctxOpacity=function(t){this.canvasContext.globalAlpha*=t<0?0:t},CanvasRendererBase.prototype.ctxFillStyle=function(t){this.canvasContext.fillStyle=t},CanvasRendererBase.prototype.ctxStrokeStyle=function(t){this.canvasContext.strokeStyle=t},CanvasRendererBase.prototype.ctxLineWidth=function(t){this.canvasContext.lineWidth=t},CanvasRendererBase.prototype.ctxLineCap=function(t){this.canvasContext.lineCap=t},CanvasRendererBase.prototype.ctxLineJoin=function(t){this.canvasContext.lineJoin=t},CanvasRendererBase.prototype.ctxMiterLimit=function(t){this.canvasContext.miterLimit=t},CanvasRendererBase.prototype.ctxFill=function(t){this.canvasContext.fill(t)},CanvasRendererBase.prototype.ctxFillRect=function(t,e,r,i){this.canvasContext.fillRect(t,e,r,i)},CanvasRendererBase.prototype.ctxStroke=function(){this.canvasContext.stroke()},CanvasRendererBase.prototype.reset=function(){this.renderConfig.clearCanvas?this.contextData.reset():this.canvasContext.restore()},CanvasRendererBase.prototype.save=function(){this.canvasContext.save()},CanvasRendererBase.prototype.restore=function(t){this.renderConfig.clearCanvas?(t&&(this.globalData.blendMode="source-over"),this.contextData.restore(t)):this.canvasContext.restore()},CanvasRendererBase.prototype.configAnimation=function(t){if(this.animationItem.wrapper){this.animationItem.container=createTag("canvas");var e=this.animationItem.container.style;e.width="100%",e.height="100%";var r="0px 0px 0px";e.transformOrigin=r,e.mozTransformOrigin=r,e.webkitTransformOrigin=r,e["-webkit-transform"]=r,e.contentVisibility=this.renderConfig.contentVisibility,this.animationItem.wrapper.appendChild(this.animationItem.container),this.canvasContext=this.animationItem.container.getContext("2d"),this.renderConfig.className&&this.animationItem.container.setAttribute("class",this.renderConfig.className),this.renderConfig.id&&this.animationItem.container.setAttribute("id",this.renderConfig.id)}else this.canvasContext=this.renderConfig.context;this.contextData.setContext(this.canvasContext),this.data=t,this.layers=t.layers,this.transformCanvas={w:t.w,h:t.h,sx:0,sy:0,tx:0,ty:0},this.setupGlobalData(t,document.body),this.globalData.canvasContext=this.canvasContext,this.globalData.renderer=this,this.globalData.isDashed=!1,this.globalData.progressiveLoad=this.renderConfig.progressiveLoad,this.globalData.transformCanvas=this.transformCanvas,this.elements=createSizedArray(t.layers.length),this.updateContainerSize()},CanvasRendererBase.prototype.updateContainerSize=function(t,e){var r,i,s,a;if(this.reset(),t?(r=t,i=e,this.canvasContext.canvas.width=r,this.canvasContext.canvas.height=i):(this.animationItem.wrapper&&this.animationItem.container?(r=this.animationItem.wrapper.offsetWidth,i=this.animationItem.wrapper.offsetHeight):(r=this.canvasContext.canvas.width,i=this.canvasContext.canvas.height),this.canvasContext.canvas.width=r*this.renderConfig.dpr,this.canvasContext.canvas.height=i*this.renderConfig.dpr),-1!==this.renderConfig.preserveAspectRatio.indexOf("meet")||-1!==this.renderConfig.preserveAspectRatio.indexOf("slice")){var n=this.renderConfig.preserveAspectRatio.split(" "),o=n[1]||"meet",h=n[0]||"xMidYMid",l=h.substr(0,4),p=h.substr(4);s=r/i,(a=this.transformCanvas.w/this.transformCanvas.h)>s&&"meet"===o||a<s&&"slice"===o?(this.transformCanvas.sx=r/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=r/(this.transformCanvas.w/this.renderConfig.dpr)):(this.transformCanvas.sx=i/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.sy=i/(this.transformCanvas.h/this.renderConfig.dpr)),this.transformCanvas.tx="xMid"===l&&(a<s&&"meet"===o||a>s&&"slice"===o)?(r-this.transformCanvas.w*(i/this.transformCanvas.h))/2*this.renderConfig.dpr:"xMax"===l&&(a<s&&"meet"===o||a>s&&"slice"===o)?(r-this.transformCanvas.w*(i/this.transformCanvas.h))*this.renderConfig.dpr:0,this.transformCanvas.ty="YMid"===p&&(a>s&&"meet"===o||a<s&&"slice"===o)?(i-this.transformCanvas.h*(r/this.transformCanvas.w))/2*this.renderConfig.dpr:"YMax"===p&&(a>s&&"meet"===o||a<s&&"slice"===o)?(i-this.transformCanvas.h*(r/this.transformCanvas.w))*this.renderConfig.dpr:0}else"none"===this.renderConfig.preserveAspectRatio?(this.transformCanvas.sx=r/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=i/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.tx=0,this.transformCanvas.ty=0):(this.transformCanvas.sx=this.renderConfig.dpr,this.transformCanvas.sy=this.renderConfig.dpr,this.transformCanvas.tx=0,this.transformCanvas.ty=0);this.transformCanvas.props=[this.transformCanvas.sx,0,0,0,0,this.transformCanvas.sy,0,0,0,0,1,0,this.transformCanvas.tx,this.transformCanvas.ty,0,1],this.ctxTransform(this.transformCanvas.props),this.canvasContext.beginPath(),this.canvasContext.rect(0,0,this.transformCanvas.w,this.transformCanvas.h),this.canvasContext.closePath(),this.canvasContext.clip(),this.renderFrame(this.renderedFrame,!0)},CanvasRendererBase.prototype.destroy=function(){var t;for(this.renderConfig.clearCanvas&&this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),t=(this.layers?this.layers.length:0)-1;t>=0;t-=1)this.elements[t]&&this.elements[t].destroy&&this.elements[t].destroy();this.elements.length=0,this.globalData.canvasContext=null,this.animationItem.container=null,this.destroyed=!0},CanvasRendererBase.prototype.renderFrame=function(t,e){if((this.renderedFrame!==t||!0!==this.renderConfig.clearCanvas||e)&&!this.destroyed&&-1!==t){this.renderedFrame=t,this.globalData.frameNum=t-this.animationItem._isFirstFrame,this.globalData.frameId+=1,this.globalData._mdf=!this.renderConfig.clearCanvas||e,this.globalData.projectInterface.currentFrame=t;var r,i=this.layers.length;for(this.completeLayers||this.checkLayers(t),r=i-1;r>=0;r-=1)(this.completeLayers||this.elements[r])&&this.elements[r].prepareFrame(t-this.layers[r].st);if(this.globalData._mdf){for(!0===this.renderConfig.clearCanvas?this.canvasContext.clearRect(0,0,this.transformCanvas.w,this.transformCanvas.h):this.save(),r=i-1;r>=0;r-=1)(this.completeLayers||this.elements[r])&&this.elements[r].renderFrame();!0!==this.renderConfig.clearCanvas&&this.restore()}}},CanvasRendererBase.prototype.buildItem=function(t){var e=this.elements;if(!e[t]&&99!==this.layers[t].ty){var r=this.createItem(this.layers[t],this,this.globalData);e[t]=r,r.initExpressions()}},CanvasRendererBase.prototype.checkPendingElements=function(){for(;this.pendingElements.length;){this.pendingElements.pop().checkParenting()}},CanvasRendererBase.prototype.hide=function(){this.animationItem.container.style.display="none"},CanvasRendererBase.prototype.show=function(){this.animationItem.container.style.display="block"},CVContextData.prototype.duplicate=function(){var t=2*this._length,e=0;for(e=this._length;e<t;e+=1)this.stack[e]=new CanvasContext;this._length=t},CVContextData.prototype.reset=function(){this.cArrPos=0,this.cTr.reset(),this.stack[this.cArrPos].opacity=1},CVContextData.prototype.restore=function(t){this.cArrPos-=1;var e,r=this.stack[this.cArrPos],i=r.transform,s=this.cTr.props;for(e=0;e<16;e+=1)s[e]=i[e];if(t){this.nativeContext.restore();var a=this.stack[this.cArrPos+1];this.appliedFillStyle=a.fillStyle,this.appliedStrokeStyle=a.strokeStyle,this.appliedLineWidth=a.lineWidth,this.appliedLineCap=a.lineCap,this.appliedLineJoin=a.lineJoin,this.appliedMiterLimit=a.miterLimit}this.nativeContext.setTransform(i[0],i[1],i[4],i[5],i[12],i[13]),(t||-1!==r.opacity&&this.currentOpacity!==r.opacity)&&(this.nativeContext.globalAlpha=r.opacity,this.currentOpacity=r.opacity),this.currentFillStyle=r.fillStyle,this.currentStrokeStyle=r.strokeStyle,this.currentLineWidth=r.lineWidth,this.currentLineCap=r.lineCap,this.currentLineJoin=r.lineJoin,this.currentMiterLimit=r.miterLimit},CVContextData.prototype.save=function(t){t&&this.nativeContext.save();var e=this.cTr.props;this._length<=this.cArrPos&&this.duplicate();var r,i=this.stack[this.cArrPos];for(r=0;r<16;r+=1)i.transform[r]=e[r];this.cArrPos+=1;var s=this.stack[this.cArrPos];s.opacity=i.opacity,s.fillStyle=i.fillStyle,s.strokeStyle=i.strokeStyle,s.lineWidth=i.lineWidth,s.lineCap=i.lineCap,s.lineJoin=i.lineJoin,s.miterLimit=i.miterLimit},CVContextData.prototype.setOpacity=function(t){this.stack[this.cArrPos].opacity=t},CVContextData.prototype.setContext=function(t){this.nativeContext=t},CVContextData.prototype.fillStyle=function(t){this.stack[this.cArrPos].fillStyle!==t&&(this.currentFillStyle=t,this.stack[this.cArrPos].fillStyle=t)},CVContextData.prototype.strokeStyle=function(t){this.stack[this.cArrPos].strokeStyle!==t&&(this.currentStrokeStyle=t,this.stack[this.cArrPos].strokeStyle=t)},CVContextData.prototype.lineWidth=function(t){this.stack[this.cArrPos].lineWidth!==t&&(this.currentLineWidth=t,this.stack[this.cArrPos].lineWidth=t)},CVContextData.prototype.lineCap=function(t){this.stack[this.cArrPos].lineCap!==t&&(this.currentLineCap=t,this.stack[this.cArrPos].lineCap=t)},CVContextData.prototype.lineJoin=function(t){this.stack[this.cArrPos].lineJoin!==t&&(this.currentLineJoin=t,this.stack[this.cArrPos].lineJoin=t)},CVContextData.prototype.miterLimit=function(t){this.stack[this.cArrPos].miterLimit!==t&&(this.currentMiterLimit=t,this.stack[this.cArrPos].miterLimit=t)},CVContextData.prototype.transform=function(t){this.transformMat.cloneFromProps(t);var e=this.cTr;this.transformMat.multiply(e),e.cloneFromProps(this.transformMat.props);var r=e.props;this.nativeContext.setTransform(r[0],r[1],r[4],r[5],r[12],r[13])},CVContextData.prototype.opacity=function(t){var e=this.stack[this.cArrPos].opacity;e*=t<0?0:t,this.stack[this.cArrPos].opacity!==e&&(this.currentOpacity!==t&&(this.nativeContext.globalAlpha=t,this.currentOpacity=t),this.stack[this.cArrPos].opacity=e)},CVContextData.prototype.fill=function(t){this.appliedFillStyle!==this.currentFillStyle&&(this.appliedFillStyle=this.currentFillStyle,this.nativeContext.fillStyle=this.appliedFillStyle),this.nativeContext.fill(t)},CVContextData.prototype.fillRect=function(t,e,r,i){this.appliedFillStyle!==this.currentFillStyle&&(this.appliedFillStyle=this.currentFillStyle,this.nativeContext.fillStyle=this.appliedFillStyle),this.nativeContext.fillRect(t,e,r,i)},CVContextData.prototype.stroke=function(){this.appliedStrokeStyle!==this.currentStrokeStyle&&(this.appliedStrokeStyle=this.currentStrokeStyle,this.nativeContext.strokeStyle=this.appliedStrokeStyle),this.appliedLineWidth!==this.currentLineWidth&&(this.appliedLineWidth=this.currentLineWidth,this.nativeContext.lineWidth=this.appliedLineWidth),this.appliedLineCap!==this.currentLineCap&&(this.appliedLineCap=this.currentLineCap,this.nativeContext.lineCap=this.appliedLineCap),this.appliedLineJoin!==this.currentLineJoin&&(this.appliedLineJoin=this.currentLineJoin,this.nativeContext.lineJoin=this.appliedLineJoin),this.appliedMiterLimit!==this.currentMiterLimit&&(this.appliedMiterLimit=this.currentMiterLimit,this.nativeContext.miterLimit=this.appliedMiterLimit),this.nativeContext.stroke()},extendPrototype([CanvasRendererBase,ICompElement,CVBaseElement],CVCompElement),CVCompElement.prototype.renderInnerContent=function(){var t,e=this.canvasContext;for(e.beginPath(),e.moveTo(0,0),e.lineTo(this.data.w,0),e.lineTo(this.data.w,this.data.h),e.lineTo(0,this.data.h),e.lineTo(0,0),e.clip(),t=this.layers.length-1;t>=0;t-=1)(this.completeLayers||this.elements[t])&&this.elements[t].renderFrame()},CVCompElement.prototype.destroy=function(){var t;for(t=this.layers.length-1;t>=0;t-=1)this.elements[t]&&this.elements[t].destroy();this.layers=null,this.elements=null},CVCompElement.prototype.createComp=function(t){return new CVCompElement(t,this.globalData,this)},extendPrototype([CanvasRendererBase],CanvasRenderer),CanvasRenderer.prototype.createComp=function(t){return new CVCompElement(t,this.globalData,this)},HBaseElement.prototype={checkBlendMode:function(){},initRendererElement:function(){this.baseElement=createTag(this.data.tg||"div"),this.data.hasMask?(this.svgElement=createNS("svg"),this.layerElement=createNS("g"),this.maskedElement=this.layerElement,this.svgElement.appendChild(this.layerElement),this.baseElement.appendChild(this.svgElement)):this.layerElement=this.baseElement,styleDiv(this.baseElement)},createContainerElements:function(){this.renderableEffectsManager=new CVEffects(this),this.transformedElement=this.baseElement,this.maskedElement=this.layerElement,this.data.ln&&this.layerElement.setAttribute("id",this.data.ln),this.data.cl&&this.layerElement.setAttribute("class",this.data.cl),0!==this.data.bm&&this.setBlendMode()},renderElement:function(){var t=this.transformedElement?this.transformedElement.style:{};if(this.finalTransform._matMdf){var e=this.finalTransform.mat.toCSS();t.transform=e,t.webkitTransform=e}this.finalTransform._opMdf&&(t.opacity=this.finalTransform.mProp.o.v)},renderFrame:function(){this.data.hd||this.hidden||(this.renderTransform(),this.renderRenderable(),this.renderElement(),this.renderInnerContent(),this._isFirstFrame&&(this._isFirstFrame=!1))},destroy:function(){this.layerElement=null,this.transformedElement=null,this.matteElement&&(this.matteElement=null),this.maskManager&&(this.maskManager.destroy(),this.maskManager=null)},createRenderableComponents:function(){this.maskManager=new MaskElement(this.data,this,this.globalData)},addEffects:function(){},setMatte:function(){}},HBaseElement.prototype.getBaseElement=SVGBaseElement.prototype.getBaseElement,HBaseElement.prototype.destroyBaseElement=HBaseElement.prototype.destroy,HBaseElement.prototype.buildElementParenting=BaseRenderer.prototype.buildElementParenting,extendPrototype([BaseElement,TransformElement,HBaseElement,HierarchyElement,FrameElement,RenderableDOMElement],HSolidElement),HSolidElement.prototype.createContent=function(){var t;this.data.hasMask?((t=createNS("rect")).setAttribute("width",this.data.sw),t.setAttribute("height",this.data.sh),t.setAttribute("fill",this.data.sc),this.svgElement.setAttribute("width",this.data.sw),this.svgElement.setAttribute("height",this.data.sh)):((t=createTag("div")).style.width=this.data.sw+"px",t.style.height=this.data.sh+"px",t.style.backgroundColor=this.data.sc),this.layerElement.appendChild(t)},extendPrototype([BaseElement,TransformElement,HSolidElement,SVGShapeElement,HBaseElement,HierarchyElement,FrameElement,RenderableElement],HShapeElement),HShapeElement.prototype._renderShapeFrame=HShapeElement.prototype.renderInnerContent,HShapeElement.prototype.createContent=function(){var t;if(this.baseElement.style.fontSize=0,this.data.hasMask)this.layerElement.appendChild(this.shapesContainer),t=this.svgElement;else{t=createNS("svg");var e=this.comp.data?this.comp.data:this.globalData.compSize;t.setAttribute("width",e.w),t.setAttribute("height",e.h),t.appendChild(this.shapesContainer),this.layerElement.appendChild(t)}this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.shapesContainer,0,[],!0),this.filterUniqueShapes(),this.shapeCont=t},HShapeElement.prototype.getTransformedPoint=function(t,e){var r,i=t.length;for(r=0;r<i;r+=1)e=t[r].mProps.v.applyToPointArray(e[0],e[1],0);return e},HShapeElement.prototype.calculateShapeBoundingBox=function(t,e){var r,i,s,a,n,o=t.sh.v,h=t.transformers,l=o._length;if(!(l<=1)){for(r=0;r<l-1;r+=1)i=this.getTransformedPoint(h,o.v[r]),s=this.getTransformedPoint(h,o.o[r]),a=this.getTransformedPoint(h,o.i[r+1]),n=this.getTransformedPoint(h,o.v[r+1]),this.checkBounds(i,s,a,n,e);o.c&&(i=this.getTransformedPoint(h,o.v[r]),s=this.getTransformedPoint(h,o.o[r]),a=this.getTransformedPoint(h,o.i[0]),n=this.getTransformedPoint(h,o.v[0]),this.checkBounds(i,s,a,n,e))}},HShapeElement.prototype.checkBounds=function(t,e,r,i,s){this.getBoundsOfCurve(t,e,r,i);var a=this.shapeBoundingBox;s.x=bmMin(a.left,s.x),s.xMax=bmMax(a.right,s.xMax),s.y=bmMin(a.top,s.y),s.yMax=bmMax(a.bottom,s.yMax)},HShapeElement.prototype.shapeBoundingBox={left:0,right:0,top:0,bottom:0},HShapeElement.prototype.tempBoundingBox={x:0,xMax:0,y:0,yMax:0,width:0,height:0},HShapeElement.prototype.getBoundsOfCurve=function(t,e,r,i){for(var s,a,n,o,h,l,p,f=[[t[0],i[0]],[t[1],i[1]]],c=0;c<2;++c)a=6*t[c]-12*e[c]+6*r[c],s=-3*t[c]+9*e[c]-9*r[c]+3*i[c],n=3*e[c]-3*t[c],a|=0,n|=0,0===(s|=0)&&0===a||(0===s?(o=-n/a)>0&&o<1&&f[c].push(this.calculateF(o,t,e,r,i,c)):(h=a*a-4*n*s)>=0&&((l=(-a+bmSqrt(h))/(2*s))>0&&l<1&&f[c].push(this.calculateF(l,t,e,r,i,c)),(p=(-a-bmSqrt(h))/(2*s))>0&&p<1&&f[c].push(this.calculateF(p,t,e,r,i,c))));this.shapeBoundingBox.left=bmMin.apply(null,f[0]),this.shapeBoundingBox.top=bmMin.apply(null,f[1]),this.shapeBoundingBox.right=bmMax.apply(null,f[0]),this.shapeBoundingBox.bottom=bmMax.apply(null,f[1])},HShapeElement.prototype.calculateF=function(t,e,r,i,s,a){return bmPow(1-t,3)*e[a]+3*bmPow(1-t,2)*t*r[a]+3*(1-t)*bmPow(t,2)*i[a]+bmPow(t,3)*s[a]},HShapeElement.prototype.calculateBoundingBox=function(t,e){var r,i=t.length;for(r=0;r<i;r+=1)t[r]&&t[r].sh?this.calculateShapeBoundingBox(t[r],e):t[r]&&t[r].it?this.calculateBoundingBox(t[r].it,e):t[r]&&t[r].style&&t[r].w&&this.expandStrokeBoundingBox(t[r].w,e)},HShapeElement.prototype.expandStrokeBoundingBox=function(t,e){var r=0;if(t.keyframes){for(var i=0;i<t.keyframes.length;i+=1){var s=t.keyframes[i].s;s>r&&(r=s)}r*=t.mult}else r=t.v*t.mult;e.x-=r,e.xMax+=r,e.y-=r,e.yMax+=r},HShapeElement.prototype.currentBoxContains=function(t){return this.currentBBox.x<=t.x&&this.currentBBox.y<=t.y&&this.currentBBox.width+this.currentBBox.x>=t.x+t.width&&this.currentBBox.height+this.currentBBox.y>=t.y+t.height},HShapeElement.prototype.renderInnerContent=function(){if(this._renderShapeFrame(),!this.hidden&&(this._isFirstFrame||this._mdf)){var t=this.tempBoundingBox,e=999999;if(t.x=e,t.xMax=-e,t.y=e,t.yMax=-e,this.calculateBoundingBox(this.itemsData,t),t.width=t.xMax<t.x?0:t.xMax-t.x,t.height=t.yMax<t.y?0:t.yMax-t.y,this.currentBoxContains(t))return;var r=!1;if(this.currentBBox.w!==t.width&&(this.currentBBox.w=t.width,this.shapeCont.setAttribute("width",t.width),r=!0),this.currentBBox.h!==t.height&&(this.currentBBox.h=t.height,this.shapeCont.setAttribute("height",t.height),r=!0),r||this.currentBBox.x!==t.x||this.currentBBox.y!==t.y){this.currentBBox.w=t.width,this.currentBBox.h=t.height,this.currentBBox.x=t.x,this.currentBBox.y=t.y,this.shapeCont.setAttribute("viewBox",this.currentBBox.x+" "+this.currentBBox.y+" "+this.currentBBox.w+" "+this.currentBBox.h);var i=this.shapeCont.style,s="translate("+this.currentBBox.x+"px,"+this.currentBBox.y+"px)";i.transform=s,i.webkitTransform=s}}},extendPrototype([BaseElement,TransformElement,HBaseElement,HierarchyElement,FrameElement,RenderableDOMElement,ITextElement],HTextElement),HTextElement.prototype.createContent=function(){if(this.isMasked=this.checkMasks(),this.isMasked){this.renderType="svg",this.compW=this.comp.data.w,this.compH=this.comp.data.h,this.svgElement.setAttribute("width",this.compW),this.svgElement.setAttribute("height",this.compH);var t=createNS("g");this.maskedElement.appendChild(t),this.innerElem=t}else this.renderType="html",this.innerElem=this.layerElement;this.checkParenting()},HTextElement.prototype.buildNewText=function(){var t=this.textProperty.currentData;this.renderedLetters=createSizedArray(t.l?t.l.length:0);var e=this.innerElem.style,r=t.fc?this.buildColor(t.fc):"rgba(0,0,0,0)";e.fill=r,e.color=r,t.sc&&(e.stroke=this.buildColor(t.sc),e.strokeWidth=t.sw+"px");var i=this.globalData.fontManager.getFontByName(t.f);if(!this.globalData.fontManager.chars)if(e.fontSize=t.finalSize+"px",e.lineHeight=t.finalSize+"px",i.fClass)this.innerElem.className=i.fClass;else{e.fontFamily=i.fFamily;var s=t.fWeight,a=t.fStyle;e.fontStyle=a,e.fontWeight=s}var n,o,h=t.l;o=h.length;var l,p,f,c,m=this.mHelper,u="",d=0;for(n=0;n<o;n+=1){if(this.globalData.fontManager.chars?(this.textPaths[d]?l=this.textPaths[d]:((l=createNS("path")).setAttribute("stroke-linecap",lineCapEnum[1]),l.setAttribute("stroke-linejoin",lineJoinEnum[2]),l.setAttribute("stroke-miterlimit","4")),this.isMasked||(this.textSpans[d]?f=(p=this.textSpans[d]).children[0]:((p=createTag("div")).style.lineHeight=0,(f=createNS("svg")).appendChild(l),styleDiv(p)))):this.isMasked?l=this.textPaths[d]?this.textPaths[d]:createNS("text"):this.textSpans[d]?(p=this.textSpans[d],l=this.textPaths[d]):(styleDiv(p=createTag("span")),styleDiv(l=createTag("span")),p.appendChild(l)),this.globalData.fontManager.chars){var y,g=this.globalData.fontManager.getCharData(t.finalText[n],i.fStyle,this.globalData.fontManager.getFontByName(t.f).fFamily);if(y=g?g.data:null,m.reset(),y&&y.shapes&&y.shapes.length&&(c=y.shapes[0].it,m.scale(t.finalSize/100,t.finalSize/100),u=this.createPathShape(m,c),l.setAttribute("d",u)),this.isMasked)this.innerElem.appendChild(l);else{if(this.innerElem.appendChild(p),y&&y.shapes){document.body.appendChild(f);var v=f.getBBox();f.setAttribute("width",v.width+2),f.setAttribute("height",v.height+2),f.setAttribute("viewBox",v.x-1+" "+(v.y-1)+" "+(v.width+2)+" "+(v.height+2));var b=f.style,x="translate("+(v.x-1)+"px,"+(v.y-1)+"px)";b.transform=x,b.webkitTransform=x,h[n].yOffset=v.y-1}else f.setAttribute("width",1),f.setAttribute("height",1);p.appendChild(f)}}else if(l.textContent=h[n].val,l.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),this.isMasked)this.innerElem.appendChild(l);else{this.innerElem.appendChild(p);var P=l.style,S="translate3d(0,"+-t.finalSize/1.2+"px,0)";P.transform=S,P.webkitTransform=S}this.isMasked?this.textSpans[d]=l:this.textSpans[d]=p,this.textSpans[d].style.display="block",this.textPaths[d]=l,d+=1}for(;d<this.textSpans.length;)this.textSpans[d].style.display="none",d+=1},HTextElement.prototype.renderInnerContent=function(){var t;if(this.validateText(),this.data.singleShape){if(!this._isFirstFrame&&!this.lettersChangedFlag)return;if(this.isMasked&&this.finalTransform._matMdf){this.svgElement.setAttribute("viewBox",-this.finalTransform.mProp.p.v[0]+" "+-this.finalTransform.mProp.p.v[1]+" "+this.compW+" "+this.compH),t=this.svgElement.style;var e="translate("+-this.finalTransform.mProp.p.v[0]+"px,"+-this.finalTransform.mProp.p.v[1]+"px)";t.transform=e,t.webkitTransform=e}}if(this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag),this.lettersChangedFlag||this.textAnimator.lettersChangedFlag){var r,i,s,a,n,o=0,h=this.textAnimator.renderedLetters,l=this.textProperty.currentData.l;for(i=l.length,r=0;r<i;r+=1)l[r].n?o+=1:(a=this.textSpans[r],n=this.textPaths[r],s=h[o],o+=1,s._mdf.m&&(this.isMasked?a.setAttribute("transform",s.m):(a.style.webkitTransform=s.m,a.style.transform=s.m)),a.style.opacity=s.o,s.sw&&s._mdf.sw&&n.setAttribute("stroke-width",s.sw),s.sc&&s._mdf.sc&&n.setAttribute("stroke",s.sc),s.fc&&s._mdf.fc&&(n.setAttribute("fill",s.fc),n.style.color=s.fc));if(this.innerElem.getBBox&&!this.hidden&&(this._isFirstFrame||this._mdf)){var p=this.innerElem.getBBox();this.currentBBox.w!==p.width&&(this.currentBBox.w=p.width,this.svgElement.setAttribute("width",p.width)),this.currentBBox.h!==p.height&&(this.currentBBox.h=p.height,this.svgElement.setAttribute("height",p.height));if(this.currentBBox.w!==p.width+2||this.currentBBox.h!==p.height+2||this.currentBBox.x!==p.x-1||this.currentBBox.y!==p.y-1){this.currentBBox.w=p.width+2,this.currentBBox.h=p.height+2,this.currentBBox.x=p.x-1,this.currentBBox.y=p.y-1,this.svgElement.setAttribute("viewBox",this.currentBBox.x+" "+this.currentBBox.y+" "+this.currentBBox.w+" "+this.currentBBox.h),t=this.svgElement.style;var f="translate("+this.currentBBox.x+"px,"+this.currentBBox.y+"px)";t.transform=f,t.webkitTransform=f}}}},extendPrototype([BaseElement,FrameElement,HierarchyElement],HCameraElement),HCameraElement.prototype.setup=function(){var t,e,r,i,s=this.comp.threeDElements.length;for(t=0;t<s;t+=1)if("3d"===(e=this.comp.threeDElements[t]).type){r=e.perspectiveElem.style,i=e.container.style;var a=this.pe.v+"px",n="0px 0px 0px",o="matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";r.perspective=a,r.webkitPerspective=a,i.transformOrigin=n,i.mozTransformOrigin=n,i.webkitTransformOrigin=n,r.transform=o,r.webkitTransform=o}},HCameraElement.prototype.createElements=function(){},HCameraElement.prototype.hide=function(){},HCameraElement.prototype.renderFrame=function(){var t,e,r=this._isFirstFrame;if(this.hierarchy)for(e=this.hierarchy.length,t=0;t<e;t+=1)r=this.hierarchy[t].finalTransform.mProp._mdf||r;if(r||this.pe._mdf||this.p&&this.p._mdf||this.px&&(this.px._mdf||this.py._mdf||this.pz._mdf)||this.rx._mdf||this.ry._mdf||this.rz._mdf||this.or._mdf||this.a&&this.a._mdf){if(this.mat.reset(),this.hierarchy)for(t=e=this.hierarchy.length-1;t>=0;t-=1){var i=this.hierarchy[t].finalTransform.mProp;this.mat.translate(-i.p.v[0],-i.p.v[1],i.p.v[2]),this.mat.rotateX(-i.or.v[0]).rotateY(-i.or.v[1]).rotateZ(i.or.v[2]),this.mat.rotateX(-i.rx.v).rotateY(-i.ry.v).rotateZ(i.rz.v),this.mat.scale(1/i.s.v[0],1/i.s.v[1],1/i.s.v[2]),this.mat.translate(i.a.v[0],i.a.v[1],i.a.v[2])}if(this.p?this.mat.translate(-this.p.v[0],-this.p.v[1],this.p.v[2]):this.mat.translate(-this.px.v,-this.py.v,this.pz.v),this.a){var s;s=this.p?[this.p.v[0]-this.a.v[0],this.p.v[1]-this.a.v[1],this.p.v[2]-this.a.v[2]]:[this.px.v-this.a.v[0],this.py.v-this.a.v[1],this.pz.v-this.a.v[2]];var a=Math.sqrt(Math.pow(s[0],2)+Math.pow(s[1],2)+Math.pow(s[2],2)),n=[s[0]/a,s[1]/a,s[2]/a],o=Math.sqrt(n[2]*n[2]+n[0]*n[0]),h=Math.atan2(n[1],o),l=Math.atan2(n[0],-n[2]);this.mat.rotateY(l).rotateX(-h)}this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v),this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]),this.mat.translate(this.globalData.compSize.w/2,this.globalData.compSize.h/2,0),this.mat.translate(0,0,this.pe.v);var p=!this._prevMat.equals(this.mat);if((p||this.pe._mdf)&&this.comp.threeDElements){var f,c,m;for(e=this.comp.threeDElements.length,t=0;t<e;t+=1)if("3d"===(f=this.comp.threeDElements[t]).type){if(p){var u=this.mat.toCSS();(m=f.container.style).transform=u,m.webkitTransform=u}this.pe._mdf&&((c=f.perspectiveElem.style).perspective=this.pe.v+"px",c.webkitPerspective=this.pe.v+"px")}this.mat.clone(this._prevMat)}}this._isFirstFrame=!1},HCameraElement.prototype.prepareFrame=function(t){this.prepareProperties(t,!0)},HCameraElement.prototype.destroy=function(){},HCameraElement.prototype.getBaseElement=function(){return null},extendPrototype([BaseElement,TransformElement,HBaseElement,HSolidElement,HierarchyElement,FrameElement,RenderableElement],HImageElement),HImageElement.prototype.createContent=function(){var t=this.globalData.getAssetsPath(this.assetData),e=new Image;this.data.hasMask?(this.imageElem=createNS("image"),this.imageElem.setAttribute("width",this.assetData.w+"px"),this.imageElem.setAttribute("height",this.assetData.h+"px"),this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink","href",t),this.layerElement.appendChild(this.imageElem),this.baseElement.setAttribute("width",this.assetData.w),this.baseElement.setAttribute("height",this.assetData.h)):this.layerElement.appendChild(e),e.crossOrigin="anonymous",e.src=t,this.data.ln&&this.baseElement.setAttribute("id",this.data.ln)},extendPrototype([BaseRenderer],HybridRendererBase),HybridRendererBase.prototype.buildItem=SVGRenderer.prototype.buildItem,HybridRendererBase.prototype.checkPendingElements=function(){for(;this.pendingElements.length;){this.pendingElements.pop().checkParenting()}},HybridRendererBase.prototype.appendElementInPos=function(t,e){var r=t.getBaseElement();if(r){var i=this.layers[e];if(i.ddd&&this.supports3d)this.addTo3dContainer(r,e);else if(this.threeDElements)this.addTo3dContainer(r,e);else{for(var s,a,n=0;n<e;)this.elements[n]&&!0!==this.elements[n]&&this.elements[n].getBaseElement&&(a=this.elements[n],s=(this.layers[n].ddd?this.getThreeDContainerByPos(n):a.getBaseElement())||s),n+=1;s?(!i.ddd||!this.supports3d)&&this.layerElement.insertBefore(r,s):(!i.ddd||!this.supports3d)&&this.layerElement.appendChild(r)}}},HybridRendererBase.prototype.createShape=function(t){return this.supports3d?new HShapeElement(t,this.globalData,this):new SVGShapeElement(t,this.globalData,this)},HybridRendererBase.prototype.createText=function(t){return this.supports3d?new HTextElement(t,this.globalData,this):new SVGTextLottieElement(t,this.globalData,this)},HybridRendererBase.prototype.createCamera=function(t){return this.camera=new HCameraElement(t,this.globalData,this),this.camera},HybridRendererBase.prototype.createImage=function(t){return this.supports3d?new HImageElement(t,this.globalData,this):new IImageElement(t,this.globalData,this)},HybridRendererBase.prototype.createSolid=function(t){return this.supports3d?new HSolidElement(t,this.globalData,this):new ISolidElement(t,this.globalData,this)},HybridRendererBase.prototype.createNull=SVGRenderer.prototype.createNull,HybridRendererBase.prototype.getThreeDContainerByPos=function(t){for(var e=0,r=this.threeDElements.length;e<r;){if(this.threeDElements[e].startPos<=t&&this.threeDElements[e].endPos>=t)return this.threeDElements[e].perspectiveElem;e+=1}return null},HybridRendererBase.prototype.createThreeDContainer=function(t,e){var r,i,s=createTag("div");styleDiv(s);var a=createTag("div");if(styleDiv(a),"3d"===e){(r=s.style).width=this.globalData.compSize.w+"px",r.height=this.globalData.compSize.h+"px";var n="50% 50%";r.webkitTransformOrigin=n,r.mozTransformOrigin=n,r.transformOrigin=n;var o="matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";(i=a.style).transform=o,i.webkitTransform=o}s.appendChild(a);var h={container:a,perspectiveElem:s,startPos:t,endPos:t,type:e};return this.threeDElements.push(h),h},HybridRendererBase.prototype.build3dContainers=function(){var t,e,r=this.layers.length,i="";for(t=0;t<r;t+=1)this.layers[t].ddd&&3!==this.layers[t].ty?("3d"!==i&&(i="3d",e=this.createThreeDContainer(t,"3d")),e.endPos=Math.max(e.endPos,t)):("2d"!==i&&(i="2d",e=this.createThreeDContainer(t,"2d")),e.endPos=Math.max(e.endPos,t));for(t=(r=this.threeDElements.length)-1;t>=0;t-=1)this.resizerElem.appendChild(this.threeDElements[t].perspectiveElem)},HybridRendererBase.prototype.addTo3dContainer=function(t,e){for(var r=0,i=this.threeDElements.length;r<i;){if(e<=this.threeDElements[r].endPos){for(var s,a=this.threeDElements[r].startPos;a<e;)this.elements[a]&&this.elements[a].getBaseElement&&(s=this.elements[a].getBaseElement()),a+=1;s?this.threeDElements[r].container.insertBefore(t,s):this.threeDElements[r].container.appendChild(t);break}r+=1}},HybridRendererBase.prototype.configAnimation=function(t){var e=createTag("div"),r=this.animationItem.wrapper,i=e.style;i.width=t.w+"px",i.height=t.h+"px",this.resizerElem=e,styleDiv(e),i.transformStyle="flat",i.mozTransformStyle="flat",i.webkitTransformStyle="flat",this.renderConfig.className&&e.setAttribute("class",this.renderConfig.className),r.appendChild(e),i.overflow="hidden";var s=createNS("svg");s.setAttribute("width","1"),s.setAttribute("height","1"),styleDiv(s),this.resizerElem.appendChild(s);var a=createNS("defs");s.appendChild(a),this.data=t,this.setupGlobalData(t,s),this.globalData.defs=a,this.layers=t.layers,this.layerElement=this.resizerElem,this.build3dContainers(),this.updateContainerSize()},HybridRendererBase.prototype.destroy=function(){this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),this.animationItem.container=null,this.globalData.defs=null;var t,e=this.layers?this.layers.length:0;for(t=0;t<e;t+=1)this.elements[t]&&this.elements[t].destroy&&this.elements[t].destroy();this.elements.length=0,this.destroyed=!0,this.animationItem=null},HybridRendererBase.prototype.updateContainerSize=function(){var t,e,r,i,s=this.animationItem.wrapper.offsetWidth,a=this.animationItem.wrapper.offsetHeight,n=s/a;this.globalData.compSize.w/this.globalData.compSize.h>n?(t=s/this.globalData.compSize.w,e=s/this.globalData.compSize.w,r=0,i=(a-this.globalData.compSize.h*(s/this.globalData.compSize.w))/2):(t=a/this.globalData.compSize.h,e=a/this.globalData.compSize.h,r=(s-this.globalData.compSize.w*(a/this.globalData.compSize.h))/2,i=0);var o=this.resizerElem.style;o.webkitTransform="matrix3d("+t+",0,0,0,0,"+e+",0,0,0,0,1,0,"+r+","+i+",0,1)",o.transform=o.webkitTransform},HybridRendererBase.prototype.renderFrame=SVGRenderer.prototype.renderFrame,HybridRendererBase.prototype.hide=function(){this.resizerElem.style.display="none"},HybridRendererBase.prototype.show=function(){this.resizerElem.style.display="block"},HybridRendererBase.prototype.initItems=function(){if(this.buildAllItems(),this.camera)this.camera.setup();else{var t,e=this.globalData.compSize.w,r=this.globalData.compSize.h,i=this.threeDElements.length;for(t=0;t<i;t+=1){var s=this.threeDElements[t].perspectiveElem.style;s.webkitPerspective=Math.sqrt(Math.pow(e,2)+Math.pow(r,2))+"px",s.perspective=s.webkitPerspective}}},HybridRendererBase.prototype.searchExtraCompositions=function(t){var e,r=t.length,i=createTag("div");for(e=0;e<r;e+=1)if(t[e].xt){var s=this.createComp(t[e],i,this.globalData.comp,null);s.initExpressions(),this.globalData.projectInterface.registerComposition(s)}},extendPrototype([HybridRendererBase,ICompElement,HBaseElement],HCompElement),HCompElement.prototype._createBaseContainerElements=HCompElement.prototype.createContainerElements,HCompElement.prototype.createContainerElements=function(){this._createBaseContainerElements(),this.data.hasMask?(this.svgElement.setAttribute("width",this.data.w),this.svgElement.setAttribute("height",this.data.h),this.transformedElement=this.baseElement):this.transformedElement=this.layerElement},HCompElement.prototype.addTo3dContainer=function(t,e){for(var r,i=0;i<e;)this.elements[i]&&this.elements[i].getBaseElement&&(r=this.elements[i].getBaseElement()),i+=1;r?this.layerElement.insertBefore(t,r):this.layerElement.appendChild(t)},HCompElement.prototype.createComp=function(t){return this.supports3d?new HCompElement(t,this.globalData,this):new SVGCompElement(t,this.globalData,this)},extendPrototype([HybridRendererBase],HybridRenderer),HybridRenderer.prototype.createComp=function(t){return this.supports3d?new HCompElement(t,this.globalData,this):new SVGCompElement(t,this.globalData,this)};var CompExpressionInterface=function(t){function e(e){for(var r=0,i=t.layers.length;r<i;){if(t.layers[r].nm===e||t.layers[r].ind===e)return t.elements[r].layerInterface;r+=1}return null}return Object.defineProperty(e,"_name",{value:t.data.nm}),e.layer=e,e.pixelAspect=1,e.height=t.data.h||t.globalData.compSize.h,e.width=t.data.w||t.globalData.compSize.w,e.pixelAspect=1,e.frameDuration=1/t.globalData.frameRate,e.displayStartTime=0,e.numLayers=t.layers.length,e};function _typeof$2(t){return(_typeof$2="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function seedRandom(t,e){var r,i=this,s=256,a="random",n=e.pow(s,6),o=e.pow(2,52),h=2*o,l=255;function p(t){var e,r=t.length,i=this,a=0,n=i.i=i.j=0,o=i.S=[];for(r||(t=[r++]);a<s;)o[a]=a++;for(a=0;a<s;a++)o[a]=o[n=l&n+t[a%r]+(e=o[a])],o[n]=e;i.g=function(t){for(var e,r=0,a=i.i,n=i.j,o=i.S;t--;)e=o[a=l&a+1],r=r*s+o[l&(o[a]=o[n=l&n+e])+(o[n]=e)];return i.i=a,i.j=n,r}}function f(t,e){return e.i=t.i,e.j=t.j,e.S=t.S.slice(),e}function c(t,e){for(var r,i=t+"",s=0;s<i.length;)e[l&s]=l&(r^=19*e[l&s])+i.charCodeAt(s++);return m(e)}function m(t){return String.fromCharCode.apply(0,t)}e.seedrandom=function(l,u,d){var y=[],g=c(function t(e,r){var i,s=[],a=_typeof$2(e);if(r&&"object"==a)for(i in e)try{s.push(t(e[i],r-1))}catch(t){}return s.length?s:"string"==a?e:e+"\0"}((u=!0===u?{entropy:!0}:u||{}).entropy?[l,m(t)]:null===l?function(){try{r;var e=new Uint8Array(s);return(i.crypto||i.msCrypto).getRandomValues(e),m(e)}catch(e){var a=i.navigator,n=a&&a.plugins;return[+new Date,i,n,i.screen,m(t)]}}():l,3),y),v=new p(y),b=function(){for(var t=v.g(6),e=n,r=0;t<o;)t=(t+r)*s,e*=s,r=v.g(1);for(;t>=h;)t/=2,e/=2,r>>>=1;return(t+r)/e};return b.int32=function(){return 0|v.g(4)},b.quick=function(){return v.g(4)/4294967296},b.double=b,c(m(v.S),t),(u.pass||d||function(t,r,i,s){return s&&(s.S&&f(s,v),t.state=function(){return f(v,{})}),i?(e[a]=t,r):t})(b,g,"global"in u?u.global:this==e,u.state)},c(e.random(),t)}function initialize$2(t){seedRandom([],t)}var propTypes={SHAPE:"shape"};function _typeof$1(t){return(_typeof$1="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var ExpressionManager=function(){var ob={},Math=BMMath,window=null,document=null,XMLHttpRequest=null,fetch=null,frames=null,_lottieGlobal={};function resetFrame(){_lottieGlobal={}}function $bm_isInstanceOfArray(t){return t.constructor===Array||t.constructor===Float32Array}function isNumerable(t,e){return"number"===t||e instanceof Number||"boolean"===t||"string"===t}function $bm_neg(t){var e=_typeof$1(t);if("number"===e||t instanceof Number||"boolean"===e)return-t;if($bm_isInstanceOfArray(t)){var r,i=t.length,s=[];for(r=0;r<i;r+=1)s[r]=-t[r];return s}return t.propType?t.v:-t}initialize$2(BMMath);var easeInBez=BezierFactory.getBezierEasing(.333,0,.833,.833,"easeIn").get,easeOutBez=BezierFactory.getBezierEasing(.167,.167,.667,1,"easeOut").get,easeInOutBez=BezierFactory.getBezierEasing(.33,0,.667,1,"easeInOut").get;function sum(t,e){var r=_typeof$1(t),i=_typeof$1(e);if(isNumerable(r,t)&&isNumerable(i,e)||"string"===r||"string"===i)return t+e;if($bm_isInstanceOfArray(t)&&isNumerable(i,e))return(t=t.slice(0))[0]+=e,t;if(isNumerable(r,t)&&$bm_isInstanceOfArray(e))return(e=e.slice(0))[0]=t+e[0],e;if($bm_isInstanceOfArray(t)&&$bm_isInstanceOfArray(e)){for(var s=0,a=t.length,n=e.length,o=[];s<a||s<n;)("number"==typeof t[s]||t[s]instanceof Number)&&("number"==typeof e[s]||e[s]instanceof Number)?o[s]=t[s]+e[s]:o[s]=void 0===e[s]?t[s]:t[s]||e[s],s+=1;return o}return 0}var add=sum;function sub(t,e){var r=_typeof$1(t),i=_typeof$1(e);if(isNumerable(r,t)&&isNumerable(i,e))return"string"===r&&(t=parseInt(t,10)),"string"===i&&(e=parseInt(e,10)),t-e;if($bm_isInstanceOfArray(t)&&isNumerable(i,e))return(t=t.slice(0))[0]-=e,t;if(isNumerable(r,t)&&$bm_isInstanceOfArray(e))return(e=e.slice(0))[0]=t-e[0],e;if($bm_isInstanceOfArray(t)&&$bm_isInstanceOfArray(e)){for(var s=0,a=t.length,n=e.length,o=[];s<a||s<n;)("number"==typeof t[s]||t[s]instanceof Number)&&("number"==typeof e[s]||e[s]instanceof Number)?o[s]=t[s]-e[s]:o[s]=void 0===e[s]?t[s]:t[s]||e[s],s+=1;return o}return 0}function mul(t,e){var r,i,s,a=_typeof$1(t),n=_typeof$1(e);if(isNumerable(a,t)&&isNumerable(n,e))return t*e;if($bm_isInstanceOfArray(t)&&isNumerable(n,e)){for(s=t.length,r=createTypedArray("float32",s),i=0;i<s;i+=1)r[i]=t[i]*e;return r}if(isNumerable(a,t)&&$bm_isInstanceOfArray(e)){for(s=e.length,r=createTypedArray("float32",s),i=0;i<s;i+=1)r[i]=t*e[i];return r}return 0}function div(t,e){var r,i,s,a=_typeof$1(t),n=_typeof$1(e);if(isNumerable(a,t)&&isNumerable(n,e))return t/e;if($bm_isInstanceOfArray(t)&&isNumerable(n,e)){for(s=t.length,r=createTypedArray("float32",s),i=0;i<s;i+=1)r[i]=t[i]/e;return r}if(isNumerable(a,t)&&$bm_isInstanceOfArray(e)){for(s=e.length,r=createTypedArray("float32",s),i=0;i<s;i+=1)r[i]=t/e[i];return r}return 0}function mod(t,e){return"string"==typeof t&&(t=parseInt(t,10)),"string"==typeof e&&(e=parseInt(e,10)),t%e}var $bm_sum=sum,$bm_sub=sub,$bm_mul=mul,$bm_div=div,$bm_mod=mod;function clamp(t,e,r){if(e>r){var i=r;r=e,e=i}return Math.min(Math.max(t,e),r)}function radiansToDegrees(t){return t/degToRads}var radians_to_degrees=radiansToDegrees;function degreesToRadians(t){return t*degToRads}var degrees_to_radians=radiansToDegrees,helperLengthArray=[0,0,0,0,0,0];function length(t,e){if("number"==typeof t||t instanceof Number)return e=e||0,Math.abs(t-e);e||(e=helperLengthArray);var r,i=Math.min(t.length,e.length),s=0;for(r=0;r<i;r+=1)s+=Math.pow(e[r]-t[r],2);return Math.sqrt(s)}function normalize(t){return div(t,length(t))}function rgbToHsl(t){var e,r,i=t[0],s=t[1],a=t[2],n=Math.max(i,s,a),o=Math.min(i,s,a),h=(n+o)/2;if(n===o)e=0,r=0;else{var l=n-o;switch(r=h>.5?l/(2-n-o):l/(n+o),n){case i:e=(s-a)/l+(s<a?6:0);break;case s:e=(a-i)/l+2;break;case a:e=(i-s)/l+4}e/=6}return[e,r,h,t[3]]}function hue2rgb(t,e,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?t+6*(e-t)*r:r<.5?e:r<2/3?t+(e-t)*(2/3-r)*6:t}function hslToRgb(t){var e,r,i,s=t[0],a=t[1],n=t[2];if(0===a)e=n,i=n,r=n;else{var o=n<.5?n*(1+a):n+a-n*a,h=2*n-o;e=hue2rgb(h,o,s+1/3),r=hue2rgb(h,o,s),i=hue2rgb(h,o,s-1/3)}return[e,r,i,t[3]]}function linear(t,e,r,i,s){if((void 0===i||void 0===s)&&(i=e,s=r,e=0,r=1),r<e){var a=r;r=e,e=a}if(t<=e)return i;if(t>=r)return s;var n=r===e?0:(t-e)/(r-e);if(!i.length)return i+(s-i)*n;var o,h=i.length,l=createTypedArray("float32",h);for(o=0;o<h;o+=1)l[o]=i[o]+(s[o]-i[o])*n;return l}function random(t,e){if(void 0===e&&(void 0===t?(t=0,e=1):(e=t,t=void 0)),e.length){var r,i=e.length;t||(t=createTypedArray("float32",i));var s=createTypedArray("float32",i),a=BMMath.random();for(r=0;r<i;r+=1)s[r]=t[r]+a*(e[r]-t[r]);return s}return void 0===t&&(t=0),t+BMMath.random()*(e-t)}function createPath(t,e,r,i){var s,a=t.length,n=shapePool.newElement();n.setPathData(!!i,a);var o,h,l=[0,0];for(s=0;s<a;s+=1)o=e&&e[s]?e[s]:l,h=r&&r[s]?r[s]:l,n.setTripleAt(t[s][0],t[s][1],h[0]+t[s][0],h[1]+t[s][1],o[0]+t[s][0],o[1]+t[s][1],s,!0);return n}function initiateExpression(elem,data,property){function noOp(t){return t}if(!elem.globalData.renderConfig.runExpressions)return noOp;var val=data.x,needsVelocity=/velocity(?![\w\d])/.test(val),_needsRandom=-1!==val.indexOf("random"),elemType=elem.data.ty,transform,$bm_transform,content,effect,thisProperty=property;thisProperty.valueAtTime=thisProperty.getValueAtTime,Object.defineProperty(thisProperty,"value",{get:function(){return thisProperty.v}}),elem.comp.frameDuration=1/elem.comp.globalData.frameRate,elem.comp.displayStartTime=0;var inPoint=elem.data.ip/elem.comp.globalData.frameRate,outPoint=elem.data.op/elem.comp.globalData.frameRate,width=elem.data.sw?elem.data.sw:0,height=elem.data.sh?elem.data.sh:0,name=elem.data.nm,loopIn,loop_in,loopOut,loop_out,smooth,toWorld,fromWorld,fromComp,toComp,fromCompToSurface,position,rotation,anchorPoint,scale,thisLayer,thisComp,mask,valueAtTime,velocityAtTime,scoped_bm_rt,expression_function=eval("[function _expression_function(){"+val+";scoped_bm_rt=$bm_rt}]")[0],numKeys=property.kf?data.k.length:0,active=!this.data||!0!==this.data.hd,wiggle=function(t,e){var r,i,s=this.pv.length?this.pv.length:1,a=createTypedArray("float32",s);var n=Math.floor(5*time);for(r=0,i=0;r<n;){for(i=0;i<s;i+=1)a[i]+=-e+2*e*BMMath.random();r+=1}var o=5*time,h=o-Math.floor(o),l=createTypedArray("float32",s);if(s>1){for(i=0;i<s;i+=1)l[i]=this.pv[i]+a[i]+(-e+2*e*BMMath.random())*h;return l}return this.pv+a[0]+(-e+2*e*BMMath.random())*h}.bind(this);function loopInDuration(t,e){return loopIn(t,e,!0)}function loopOutDuration(t,e){return loopOut(t,e,!0)}thisProperty.loopIn&&(loopIn=thisProperty.loopIn.bind(thisProperty),loop_in=loopIn),thisProperty.loopOut&&(loopOut=thisProperty.loopOut.bind(thisProperty),loop_out=loopOut),thisProperty.smooth&&(smooth=thisProperty.smooth.bind(thisProperty)),this.getValueAtTime&&(valueAtTime=this.getValueAtTime.bind(this)),this.getVelocityAtTime&&(velocityAtTime=this.getVelocityAtTime.bind(this));var comp=elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface);function lookAt(t,e){var r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],i=Math.atan2(r[0],Math.sqrt(r[1]*r[1]+r[2]*r[2]))/degToRads;return[-Math.atan2(r[1],r[2])/degToRads,i,0]}function easeOut(t,e,r,i,s){return applyEase(easeOutBez,t,e,r,i,s)}function easeIn(t,e,r,i,s){return applyEase(easeInBez,t,e,r,i,s)}function ease(t,e,r,i,s){return applyEase(easeInOutBez,t,e,r,i,s)}function applyEase(t,e,r,i,s,a){void 0===s?(s=r,a=i):e=(e-r)/(i-r),e>1?e=1:e<0&&(e=0);var n=t(e);if($bm_isInstanceOfArray(s)){var o,h=s.length,l=createTypedArray("float32",h);for(o=0;o<h;o+=1)l[o]=(a[o]-s[o])*n+s[o];return l}return(a-s)*n+s}function nearestKey(t){var e,r,i,s=data.k.length;if(data.k.length&&"number"!=typeof data.k[0])if(r=-1,(t*=elem.comp.globalData.frameRate)<data.k[0].t)r=1,i=data.k[0].t;else{for(e=0;e<s-1;e+=1){if(t===data.k[e].t){r=e+1,i=data.k[e].t;break}if(t>data.k[e].t&&t<data.k[e+1].t){t-data.k[e].t>data.k[e+1].t-t?(r=e+2,i=data.k[e+1].t):(r=e+1,i=data.k[e].t);break}}-1===r&&(r=e+1,i=data.k[e].t)}else r=0,i=0;var a={};return a.index=r,a.time=i/elem.comp.globalData.frameRate,a}function key(t){var e,r,i;if(!data.k.length||"number"==typeof data.k[0])throw new Error("The property has no keyframe at index "+t);t-=1,e={time:data.k[t].t/elem.comp.globalData.frameRate,value:[]};var s=Object.prototype.hasOwnProperty.call(data.k[t],"s")?data.k[t].s:data.k[t-1].e;for(i=s.length,r=0;r<i;r+=1)e[r]=s[r],e.value[r]=s[r];return e}function framesToTime(t,e){return e||(e=elem.comp.globalData.frameRate),t/e}function timeToFrames(t,e){return!t&&0!==t&&(t=time),e||(e=elem.comp.globalData.frameRate),t*e}function seedRandom(t){BMMath.seedrandom(randSeed+t)}function sourceRectAtTime(){return elem.sourceRectAtTime()}function substring(t,e){return"string"==typeof value?void 0===e?value.substring(t):value.substring(t,e):""}function substr(t,e){return"string"==typeof value?void 0===e?value.substr(t):value.substr(t,e):""}function posterizeTime(t){time=0===t?0:Math.floor(time*t)/t,value=valueAtTime(time)}var time,velocity,value,text,textIndex,textTotal,selectorValue,index=elem.data.ind,hasParent=!(!elem.hierarchy||!elem.hierarchy.length),parent,randSeed=Math.floor(1e6*Math.random()),globalData=elem.globalData;function executeExpression(t){return value=t,this.frameExpressionId===elem.globalData.frameId&&"textSelector"!==this.propType?value:("textSelector"===this.propType&&(textIndex=this.textIndex,textTotal=this.textTotal,selectorValue=this.selectorValue),thisLayer||(text=elem.layerInterface.text,thisLayer=elem.layerInterface,thisComp=elem.comp.compInterface,toWorld=thisLayer.toWorld.bind(thisLayer),fromWorld=thisLayer.fromWorld.bind(thisLayer),fromComp=thisLayer.fromComp.bind(thisLayer),toComp=thisLayer.toComp.bind(thisLayer),mask=thisLayer.mask?thisLayer.mask.bind(thisLayer):null,fromCompToSurface=fromComp),transform||(transform=elem.layerInterface("ADBE Transform Group"),$bm_transform=transform,transform&&(anchorPoint=transform.anchorPoint)),4===elemType&&!content&&(content=thisLayer("ADBE Root Vectors Group")),effect||(effect=thisLayer(4)),(hasParent=!(!elem.hierarchy||!elem.hierarchy.length))&&!parent&&(parent=elem.hierarchy[0].layerInterface),time=this.comp.renderedFrame/this.comp.globalData.frameRate,_needsRandom&&seedRandom(randSeed+time),needsVelocity&&(velocity=velocityAtTime(time)),expression_function(),this.frameExpressionId=elem.globalData.frameId,scoped_bm_rt=scoped_bm_rt.propType===propTypes.SHAPE?scoped_bm_rt.v:scoped_bm_rt)}return executeExpression.__preventDeadCodeRemoval=[$bm_transform,anchorPoint,time,velocity,inPoint,outPoint,width,height,name,loop_in,loop_out,smooth,toComp,fromCompToSurface,toWorld,fromWorld,mask,position,rotation,scale,thisComp,numKeys,active,wiggle,loopInDuration,loopOutDuration,comp,lookAt,easeOut,easeIn,ease,nearestKey,key,text,textIndex,textTotal,selectorValue,framesToTime,timeToFrames,sourceRectAtTime,substring,substr,posterizeTime,index,globalData],executeExpression}return ob.initiateExpression=initiateExpression,ob.__preventDeadCodeRemoval=[window,document,XMLHttpRequest,fetch,frames,$bm_neg,add,$bm_sum,$bm_sub,$bm_mul,$bm_div,$bm_mod,clamp,radians_to_degrees,degreesToRadians,degrees_to_radians,normalize,rgbToHsl,hslToRgb,linear,random,createPath,_lottieGlobal],ob.resetFrame=resetFrame,ob}(),Expressions=function(){var t={};return t.initExpressions=function(t){var e=0,r=[];t.renderer.compInterface=CompExpressionInterface(t.renderer),t.renderer.globalData.projectInterface.registerComposition(t.renderer),t.renderer.globalData.pushExpression=function(){e+=1},t.renderer.globalData.popExpression=function(){0===(e-=1)&&function(){var t,e=r.length;for(t=0;t<e;t+=1)r[t].release();r.length=0}()},t.renderer.globalData.registerExpressionProperty=function(t){-1===r.indexOf(t)&&r.push(t)}},t.resetFrame=ExpressionManager.resetFrame,t}(),MaskManagerInterface=function(){function t(t,e){this._mask=t,this._data=e}Object.defineProperty(t.prototype,"maskPath",{get:function(){return this._mask.prop.k&&this._mask.prop.getValue(),this._mask.prop}}),Object.defineProperty(t.prototype,"maskOpacity",{get:function(){return this._mask.op.k&&this._mask.op.getValue(),100*this._mask.op.v}});return function(e){var r,i=createSizedArray(e.viewData.length),s=e.viewData.length;for(r=0;r<s;r+=1)i[r]=new t(e.viewData[r],e.masksProperties[r]);return function(t){for(r=0;r<s;){if(e.masksProperties[r].nm===t)return i[r];r+=1}return null}}}(),ExpressionPropertyInterface=function(){var t={pv:0,v:0,mult:1},e={pv:[0,0,0],v:[0,0,0],mult:1};function r(t,e,r){Object.defineProperty(t,"velocity",{get:function(){return e.getVelocityAtTime(e.comp.currentFrame)}}),t.numKeys=e.keyframes?e.keyframes.length:0,t.key=function(i){if(!t.numKeys)return 0;var s="";s="s"in e.keyframes[i-1]?e.keyframes[i-1].s:"e"in e.keyframes[i-2]?e.keyframes[i-2].e:e.keyframes[i-2].s;var a="unidimensional"===r?new Number(s):Object.assign({},s);return a.time=e.keyframes[i-1].t/e.elem.comp.globalData.frameRate,a.value="unidimensional"===r?s[0]:s,a},t.valueAtTime=e.getValueAtTime,t.speedAtTime=e.getSpeedAtTime,t.velocityAtTime=e.getVelocityAtTime,t.propertyGroup=e.propertyGroup}function i(){return t}return function(s){return s?"unidimensional"===s.propType?function(e){(!e||!("pv"in e))&&(e=t);var i=1/e.mult,s=e.pv*i,a=new Number(s);return a.value=s,r(a,e,"unidimensional"),function(){return e.k&&e.getValue(),s=e.v*i,a.value!==s&&((a=new Number(s)).value=s,r(a,e,"unidimensional")),a}}(s):function(t){(!t||!("pv"in t))&&(t=e);var i=1/t.mult,s=t.data&&t.data.l||t.pv.length,a=createTypedArray("float32",s),n=createTypedArray("float32",s);return a.value=n,r(a,t,"multidimensional"),function(){t.k&&t.getValue();for(var e=0;e<s;e+=1)n[e]=t.v[e]*i,a[e]=n[e];return a}}(s):i}}(),TransformExpressionInterface=function(t){function e(t){switch(t){case"scale":case"Scale":case"ADBE Scale":case 6:return e.scale;case"rotation":case"Rotation":case"ADBE Rotation":case"ADBE Rotate Z":case 10:return e.rotation;case"ADBE Rotate X":return e.xRotation;case"ADBE Rotate Y":return e.yRotation;case"position":case"Position":case"ADBE Position":case 2:return e.position;case"ADBE Position_0":return e.xPosition;case"ADBE Position_1":return e.yPosition;case"ADBE Position_2":return e.zPosition;case"anchorPoint":case"AnchorPoint":case"Anchor Point":case"ADBE AnchorPoint":case 1:return e.anchorPoint;case"opacity":case"Opacity":case 11:return e.opacity;default:return null}}var r,i,s,a;return Object.defineProperty(e,"rotation",{get:ExpressionPropertyInterface(t.r||t.rz)}),Object.defineProperty(e,"zRotation",{get:ExpressionPropertyInterface(t.rz||t.r)}),Object.defineProperty(e,"xRotation",{get:ExpressionPropertyInterface(t.rx)}),Object.defineProperty(e,"yRotation",{get:ExpressionPropertyInterface(t.ry)}),Object.defineProperty(e,"scale",{get:ExpressionPropertyInterface(t.s)}),t.p?a=ExpressionPropertyInterface(t.p):(r=ExpressionPropertyInterface(t.px),i=ExpressionPropertyInterface(t.py),t.pz&&(s=ExpressionPropertyInterface(t.pz))),Object.defineProperty(e,"position",{get:function(){return t.p?a():[r(),i(),s?s():0]}}),Object.defineProperty(e,"xPosition",{get:ExpressionPropertyInterface(t.px)}),Object.defineProperty(e,"yPosition",{get:ExpressionPropertyInterface(t.py)}),Object.defineProperty(e,"zPosition",{get:ExpressionPropertyInterface(t.pz)}),Object.defineProperty(e,"anchorPoint",{get:ExpressionPropertyInterface(t.a)}),Object.defineProperty(e,"opacity",{get:ExpressionPropertyInterface(t.o)}),Object.defineProperty(e,"skew",{get:ExpressionPropertyInterface(t.sk)}),Object.defineProperty(e,"skewAxis",{get:ExpressionPropertyInterface(t.sa)}),Object.defineProperty(e,"orientation",{get:ExpressionPropertyInterface(t.or)}),e},LayerExpressionInterface=function(){function t(t){var e=new Matrix;void 0!==t?this._elem.finalTransform.mProp.getValueAtTime(t).clone(e):this._elem.finalTransform.mProp.applyToMatrix(e);return e}function e(t,e){var r=this.getMatrix(e);return r.props[12]=0,r.props[13]=0,r.props[14]=0,this.applyPoint(r,t)}function r(t,e){var r=this.getMatrix(e);return this.applyPoint(r,t)}function i(t,e){var r=this.getMatrix(e);return r.props[12]=0,r.props[13]=0,r.props[14]=0,this.invertPoint(r,t)}function s(t,e){var r=this.getMatrix(e);return this.invertPoint(r,t)}function a(t,e){if(this._elem.hierarchy&&this._elem.hierarchy.length){var r,i=this._elem.hierarchy.length;for(r=0;r<i;r+=1)this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(t)}return t.applyToPointArray(e[0],e[1],e[2]||0)}function n(t,e){if(this._elem.hierarchy&&this._elem.hierarchy.length){var r,i=this._elem.hierarchy.length;for(r=0;r<i;r+=1)this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(t)}return t.inversePoint(e)}function o(t){var e=new Matrix;if(e.reset(),this._elem.finalTransform.mProp.applyToMatrix(e),this._elem.hierarchy&&this._elem.hierarchy.length){var r,i=this._elem.hierarchy.length;for(r=0;r<i;r+=1)this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(e);return e.inversePoint(t)}return e.inversePoint(t)}function h(){return[1,1,1,1]}return function(l){var p;function f(t){switch(t){case"ADBE Root Vectors Group":case"Contents":case 2:return f.shapeInterface;case 1:case 6:case"Transform":case"transform":case"ADBE Transform Group":return p;case 4:case"ADBE Effect Parade":case"effects":case"Effects":return f.effect;case"ADBE Text Properties":return f.textInterface;default:return null}}f.getMatrix=t,f.invertPoint=n,f.applyPoint=a,f.toWorld=r,f.toWorldVec=e,f.fromWorld=s,f.fromWorldVec=i,f.toComp=r,f.fromComp=o,f.sampleImage=h,f.sourceRectAtTime=l.sourceRectAtTime.bind(l),f._elem=l;var c=getDescriptor(p=TransformExpressionInterface(l.finalTransform.mProp),"anchorPoint");return Object.defineProperties(f,{hasParent:{get:function(){return l.hierarchy.length}},parent:{get:function(){return l.hierarchy[0].layerInterface}},rotation:getDescriptor(p,"rotation"),scale:getDescriptor(p,"scale"),position:getDescriptor(p,"position"),opacity:getDescriptor(p,"opacity"),anchorPoint:c,anchor_point:c,transform:{get:function(){return p}},active:{get:function(){return l.isInRange}}}),f.startTime=l.data.st,f.index=l.data.ind,f.source=l.data.refId,f.height=0===l.data.ty?l.data.h:100,f.width=0===l.data.ty?l.data.w:100,f.inPoint=l.data.ip/l.comp.globalData.frameRate,f.outPoint=l.data.op/l.comp.globalData.frameRate,f._name=l.data.nm,f.registerMaskInterface=function(t){f.mask=new MaskManagerInterface(t,l)},f.registerEffectsInterface=function(t){f.effect=t},f}}(),propertyGroupFactory=function(t,e){return function(r){return(r=void 0===r?1:r)<=0?t:e(r-1)}},PropertyInterface=function(t,e){var r={_name:t};return function(t){return(t=void 0===t?1:t)<=0?r:e(t-1)}},EffectsExpressionInterface=function(){function t(r,i,s,a){function n(t){for(var e=r.ef,i=0,s=e.length;i<s;){if(t===e[i].nm||t===e[i].mn||t===e[i].ix)return 5===e[i].ty?l[i]:l[i]();i+=1}throw new Error}var o,h=propertyGroupFactory(n,s),l=[],p=r.ef.length;for(o=0;o<p;o+=1)5===r.ef[o].ty?l.push(t(r.ef[o],i.effectElements[o],i.effectElements[o].propertyGroup,a)):l.push(e(i.effectElements[o],r.ef[o].ty,a,h));return"ADBE Color Control"===r.mn&&Object.defineProperty(n,"color",{get:function(){return l[0]()}}),Object.defineProperties(n,{numProperties:{get:function(){return r.np}},_name:{value:r.nm},propertyGroup:{value:h}}),n.enabled=0!==r.en,n.active=n.enabled,n}function e(t,e,r,i){var s=ExpressionPropertyInterface(t.p);return t.p.setGroupProperty&&t.p.setGroupProperty(PropertyInterface("",i)),function(){return 10===e?r.comp.compInterface(t.p.v):s()}}return{createEffectsInterface:function(e,r){if(e.effectsManager){var i,s=[],a=e.data.ef,n=e.effectsManager.effectElements.length;for(i=0;i<n;i+=1)s.push(t(a[i],e.effectsManager.effectElements[i],r,e));var o=e.data.ef||[],h=function(t){for(i=0,n=o.length;i<n;){if(t===o[i].nm||t===o[i].mn||t===o[i].ix)return s[i];i+=1}return null};return Object.defineProperty(h,"numProperties",{get:function(){return o.length}}),h}return null}}}(),ShapePathInterface=function(t,e,r){var i=e.sh;function s(t){return"Shape"===t||"shape"===t||"Path"===t||"path"===t||"ADBE Vector Shape"===t||2===t?s.path:null}var a=propertyGroupFactory(s,r);return i.setGroupProperty(PropertyInterface("Path",a)),Object.defineProperties(s,{path:{get:function(){return i.k&&i.getValue(),i}},shape:{get:function(){return i.k&&i.getValue(),i}},_name:{value:t.nm},ix:{value:t.ix},propertyIndex:{value:t.ix},mn:{value:t.mn},propertyGroup:{value:r}}),s},ShapeExpressionInterface=function(){function t(t,o,m){var u,d=[],y=t?t.length:0;for(u=0;u<y;u+=1)"gr"===t[u].ty?d.push(e(t[u],o[u],m)):"fl"===t[u].ty?d.push(r(t[u],o[u],m)):"st"===t[u].ty?d.push(a(t[u],o[u],m)):"tm"===t[u].ty?d.push(n(t[u],o[u],m)):"tr"===t[u].ty||("el"===t[u].ty?d.push(h(t[u],o[u],m)):"sr"===t[u].ty?d.push(l(t[u],o[u],m)):"sh"===t[u].ty?d.push(ShapePathInterface(t[u],o[u],m)):"rc"===t[u].ty?d.push(p(t[u],o[u],m)):"rd"===t[u].ty?d.push(f(t[u],o[u],m)):"rp"===t[u].ty?d.push(c(t[u],o[u],m)):"gf"===t[u].ty?d.push(i(t[u],o[u],m)):d.push(s(t[u],o[u])));return d}function e(e,r,i){var s=function t(e){switch(e){case"ADBE Vectors Group":case"Contents":case 2:return t.content;default:return t.transform}};s.propertyGroup=propertyGroupFactory(s,i);var a=function(e,r,i){var s,a=function(t){for(var e=0,r=s.length;e<r;){if(s[e]._name===t||s[e].mn===t||s[e].propertyIndex===t||s[e].ix===t||s[e].ind===t)return s[e];e+=1}return"number"==typeof t?s[t-1]:null};a.propertyGroup=propertyGroupFactory(a,i),s=t(e.it,r.it,a.propertyGroup),a.numProperties=s.length;var n=o(e.it[e.it.length-1],r.it[r.it.length-1],a.propertyGroup);return a.transform=n,a.propertyIndex=e.cix,a._name=e.nm,a}(e,r,s.propertyGroup),n=o(e.it[e.it.length-1],r.it[r.it.length-1],s.propertyGroup);return s.content=a,s.transform=n,Object.defineProperty(s,"_name",{get:function(){return e.nm}}),s.numProperties=e.np,s.propertyIndex=e.ix,s.nm=e.nm,s.mn=e.mn,s}function r(t,e,r){function i(t){return"Color"===t||"color"===t?i.color:"Opacity"===t||"opacity"===t?i.opacity:null}return Object.defineProperties(i,{color:{get:ExpressionPropertyInterface(e.c)},opacity:{get:ExpressionPropertyInterface(e.o)},_name:{value:t.nm},mn:{value:t.mn}}),e.c.setGroupProperty(PropertyInterface("Color",r)),e.o.setGroupProperty(PropertyInterface("Opacity",r)),i}function i(t,e,r){function i(t){return"Start Point"===t||"start point"===t?i.startPoint:"End Point"===t||"end point"===t?i.endPoint:"Opacity"===t||"opacity"===t?i.opacity:null}return Object.defineProperties(i,{startPoint:{get:ExpressionPropertyInterface(e.s)},endPoint:{get:ExpressionPropertyInterface(e.e)},opacity:{get:ExpressionPropertyInterface(e.o)},type:{get:function(){return"a"}},_name:{value:t.nm},mn:{value:t.mn}}),e.s.setGroupProperty(PropertyInterface("Start Point",r)),e.e.setGroupProperty(PropertyInterface("End Point",r)),e.o.setGroupProperty(PropertyInterface("Opacity",r)),i}function s(){return function(){return null}}function a(t,e,r){var i=propertyGroupFactory(l,r),s=propertyGroupFactory(h,i);var a,n,o=t.d?t.d.length:0,h={};for(a=0;a<o;a+=1)n=a,Object.defineProperty(h,t.d[n].nm,{get:ExpressionPropertyInterface(e.d.dataProps[n].p)}),e.d.dataProps[a].p.setGroupProperty(s);function l(t){return"Color"===t||"color"===t?l.color:"Opacity"===t||"opacity"===t?l.opacity:"Stroke Width"===t||"stroke width"===t?l.strokeWidth:null}return Object.defineProperties(l,{color:{get:ExpressionPropertyInterface(e.c)},opacity:{get:ExpressionPropertyInterface(e.o)},strokeWidth:{get:ExpressionPropertyInterface(e.w)},dash:{get:function(){return h}},_name:{value:t.nm},mn:{value:t.mn}}),e.c.setGroupProperty(PropertyInterface("Color",i)),e.o.setGroupProperty(PropertyInterface("Opacity",i)),e.w.setGroupProperty(PropertyInterface("Stroke Width",i)),l}function n(t,e,r){function i(e){return e===t.e.ix||"End"===e||"end"===e?i.end:e===t.s.ix?i.start:e===t.o.ix?i.offset:null}var s=propertyGroupFactory(i,r);return i.propertyIndex=t.ix,e.s.setGroupProperty(PropertyInterface("Start",s)),e.e.setGroupProperty(PropertyInterface("End",s)),e.o.setGroupProperty(PropertyInterface("Offset",s)),i.propertyIndex=t.ix,i.propertyGroup=r,Object.defineProperties(i,{start:{get:ExpressionPropertyInterface(e.s)},end:{get:ExpressionPropertyInterface(e.e)},offset:{get:ExpressionPropertyInterface(e.o)},_name:{value:t.nm}}),i.mn=t.mn,i}function o(t,e,r){function i(e){return t.a.ix===e||"Anchor Point"===e?i.anchorPoint:t.o.ix===e||"Opacity"===e?i.opacity:t.p.ix===e||"Position"===e?i.position:t.r.ix===e||"Rotation"===e||"ADBE Vector Rotation"===e?i.rotation:t.s.ix===e||"Scale"===e?i.scale:t.sk&&t.sk.ix===e||"Skew"===e?i.skew:t.sa&&t.sa.ix===e||"Skew Axis"===e?i.skewAxis:null}var s=propertyGroupFactory(i,r);return e.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity",s)),e.transform.mProps.p.setGroupProperty(PropertyInterface("Position",s)),e.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point",s)),e.transform.mProps.s.setGroupProperty(PropertyInterface("Scale",s)),e.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation",s)),e.transform.mProps.sk&&(e.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew",s)),e.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle",s))),e.transform.op.setGroupProperty(PropertyInterface("Opacity",s)),Object.defineProperties(i,{opacity:{get:ExpressionPropertyInterface(e.transform.mProps.o)},position:{get:ExpressionPropertyInterface(e.transform.mProps.p)},anchorPoint:{get:ExpressionPropertyInterface(e.transform.mProps.a)},scale:{get:ExpressionPropertyInterface(e.transform.mProps.s)},rotation:{get:ExpressionPropertyInterface(e.transform.mProps.r)},skew:{get:ExpressionPropertyInterface(e.transform.mProps.sk)},skewAxis:{get:ExpressionPropertyInterface(e.transform.mProps.sa)},_name:{value:t.nm}}),i.ty="tr",i.mn=t.mn,i.propertyGroup=r,i}function h(t,e,r){function i(e){return t.p.ix===e?i.position:t.s.ix===e?i.size:null}var s=propertyGroupFactory(i,r);i.propertyIndex=t.ix;var a="tm"===e.sh.ty?e.sh.prop:e.sh;return a.s.setGroupProperty(PropertyInterface("Size",s)),a.p.setGroupProperty(PropertyInterface("Position",s)),Object.defineProperties(i,{size:{get:ExpressionPropertyInterface(a.s)},position:{get:ExpressionPropertyInterface(a.p)},_name:{value:t.nm}}),i.mn=t.mn,i}function l(t,e,r){function i(e){return t.p.ix===e?i.position:t.r.ix===e?i.rotation:t.pt.ix===e?i.points:t.or.ix===e||"ADBE Vector Star Outer Radius"===e?i.outerRadius:t.os.ix===e?i.outerRoundness:!t.ir||t.ir.ix!==e&&"ADBE Vector Star Inner Radius"!==e?t.is&&t.is.ix===e?i.innerRoundness:null:i.innerRadius}var s=propertyGroupFactory(i,r),a="tm"===e.sh.ty?e.sh.prop:e.sh;return i.propertyIndex=t.ix,a.or.setGroupProperty(PropertyInterface("Outer Radius",s)),a.os.setGroupProperty(PropertyInterface("Outer Roundness",s)),a.pt.setGroupProperty(PropertyInterface("Points",s)),a.p.setGroupProperty(PropertyInterface("Position",s)),a.r.setGroupProperty(PropertyInterface("Rotation",s)),t.ir&&(a.ir.setGroupProperty(PropertyInterface("Inner Radius",s)),a.is.setGroupProperty(PropertyInterface("Inner Roundness",s))),Object.defineProperties(i,{position:{get:ExpressionPropertyInterface(a.p)},rotation:{get:ExpressionPropertyInterface(a.r)},points:{get:ExpressionPropertyInterface(a.pt)},outerRadius:{get:ExpressionPropertyInterface(a.or)},outerRoundness:{get:ExpressionPropertyInterface(a.os)},innerRadius:{get:ExpressionPropertyInterface(a.ir)},innerRoundness:{get:ExpressionPropertyInterface(a.is)},_name:{value:t.nm}}),i.mn=t.mn,i}function p(t,e,r){function i(e){return t.p.ix===e?i.position:t.r.ix===e?i.roundness:t.s.ix===e||"Size"===e||"ADBE Vector Rect Size"===e?i.size:null}var s=propertyGroupFactory(i,r),a="tm"===e.sh.ty?e.sh.prop:e.sh;return i.propertyIndex=t.ix,a.p.setGroupProperty(PropertyInterface("Position",s)),a.s.setGroupProperty(PropertyInterface("Size",s)),a.r.setGroupProperty(PropertyInterface("Rotation",s)),Object.defineProperties(i,{position:{get:ExpressionPropertyInterface(a.p)},roundness:{get:ExpressionPropertyInterface(a.r)},size:{get:ExpressionPropertyInterface(a.s)},_name:{value:t.nm}}),i.mn=t.mn,i}function f(t,e,r){function i(e){return t.r.ix===e||"Round Corners 1"===e?i.radius:null}var s=propertyGroupFactory(i,r),a=e;return i.propertyIndex=t.ix,a.rd.setGroupProperty(PropertyInterface("Radius",s)),Object.defineProperties(i,{radius:{get:ExpressionPropertyInterface(a.rd)},_name:{value:t.nm}}),i.mn=t.mn,i}function c(t,e,r){function i(e){return t.c.ix===e||"Copies"===e?i.copies:t.o.ix===e||"Offset"===e?i.offset:null}var s=propertyGroupFactory(i,r),a=e;return i.propertyIndex=t.ix,a.c.setGroupProperty(PropertyInterface("Copies",s)),a.o.setGroupProperty(PropertyInterface("Offset",s)),Object.defineProperties(i,{copies:{get:ExpressionPropertyInterface(a.c)},offset:{get:ExpressionPropertyInterface(a.o)},_name:{value:t.nm}}),i.mn=t.mn,i}return function(e,r,i){var s;function a(t){if("number"==typeof t)return 0===(t=void 0===t?1:t)?i:s[t-1];for(var e=0,r=s.length;e<r;){if(s[e]._name===t)return s[e];e+=1}return null}return a.propertyGroup=propertyGroupFactory(a,(function(){return i})),s=t(e,r,a.propertyGroup),a.numProperties=s.length,a._name="Contents",a}}(),TextExpressionInterface=function(t){var e;function r(t){switch(t){case"ADBE Text Document":return r.sourceText;default:return null}}return Object.defineProperty(r,"sourceText",{get:function(){t.textProperty.getValue();var r=t.textProperty.currentData.t;return(!e||r!==e.value)&&((e=new String(r)).value=r||new String(r),Object.defineProperty(e,"style",{get:function(){return{fillColor:t.textProperty.currentData.fc}}})),e}}),r};function _typeof(t){return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}var FootageInterface=(e=function(t){function e(t){return"Outline"===t?e.outlineInterface():null}return e._name="Outline",e.outlineInterface=function(t){var e="",r=t.getFootageData();function i(t){if(r[t])return e=t,"object"===_typeof(r=r[t])?i:r;var s=t.indexOf(e);if(-1!==s){var a=parseInt(t.substr(s+e.length),10);return"object"===_typeof(r=r[a])?i:r}return""}return function(){return e="",r=t.getFootageData(),i}}(t),e},function(t){function r(t){return"Data"===t?r.dataInterface:null}return r._name="Data",r.dataInterface=e(t),r}),interfaces={layer:LayerExpressionInterface,effects:EffectsExpressionInterface,comp:CompExpressionInterface,shape:ShapeExpressionInterface,text:TextExpressionInterface,footage:FootageInterface},e;function getInterface(t){return interfaces[t]||null}var expressionHelpers={searchExpressions:function(t,e,r){e.x&&(r.k=!0,r.x=!0,r.initiateExpression=ExpressionManager.initiateExpression,r.effectsSequence.push(r.initiateExpression(t,e,r).bind(r)))},getSpeedAtTime:function(t){var e=this.getValueAtTime(t),r=this.getValueAtTime(t+-.01),i=0;if(e.length){var s;for(s=0;s<e.length;s+=1)i+=Math.pow(r[s]-e[s],2);i=100*Math.sqrt(i)}else i=0;return i},getVelocityAtTime:function(t){if(void 0!==this.vel)return this.vel;var e,r,i=-.001,s=this.getValueAtTime(t),a=this.getValueAtTime(t+i);if(s.length)for(e=createTypedArray("float32",s.length),r=0;r<s.length;r+=1)e[r]=(a[r]-s[r])/i;else e=(a-s)/i;return e},getValueAtTime:function(t){return t*=this.elem.globalData.frameRate,(t-=this.offsetTime)!==this._cachingAtTime.lastFrame&&(this._cachingAtTime.lastIndex=this._cachingAtTime.lastFrame<t?this._cachingAtTime.lastIndex:0,this._cachingAtTime.value=this.interpolateValue(t,this._cachingAtTime),this._cachingAtTime.lastFrame=t),this._cachingAtTime.value},getStaticValueAtTime:function(){return this.pv},setGroupProperty:function(t){this.propertyGroup=t}};function addPropertyDecorator(){function t(t,e,r){if(!this.k||!this.keyframes)return this.pv;t=t?t.toLowerCase():"";var i,s,a,n,o,h=this.comp.renderedFrame,l=this.keyframes,p=l[l.length-1].t;if(h<=p)return this.pv;if(r?s=p-(i=e?Math.abs(p-this.elem.comp.globalData.frameRate*e):Math.max(0,p-this.elem.data.ip)):((!e||e>l.length-1)&&(e=l.length-1),i=p-(s=l[l.length-1-e].t)),"pingpong"===t){if(Math.floor((h-s)/i)%2!=0)return this.getValueAtTime((i-(h-s)%i+s)/this.comp.globalData.frameRate,0)}else{if("offset"===t){var f=this.getValueAtTime(s/this.comp.globalData.frameRate,0),c=this.getValueAtTime(p/this.comp.globalData.frameRate,0),m=this.getValueAtTime(((h-s)%i+s)/this.comp.globalData.frameRate,0),u=Math.floor((h-s)/i);if(this.pv.length){for(n=(o=new Array(f.length)).length,a=0;a<n;a+=1)o[a]=(c[a]-f[a])*u+m[a];return o}return(c-f)*u+m}if("continue"===t){var d=this.getValueAtTime(p/this.comp.globalData.frameRate,0),y=this.getValueAtTime((p-.001)/this.comp.globalData.frameRate,0);if(this.pv.length){for(n=(o=new Array(d.length)).length,a=0;a<n;a+=1)o[a]=d[a]+(d[a]-y[a])*((h-p)/this.comp.globalData.frameRate)/5e-4;return o}return d+(h-p)/.001*(d-y)}}return this.getValueAtTime(((h-s)%i+s)/this.comp.globalData.frameRate,0)}function e(t,e,r){if(!this.k)return this.pv;t=t?t.toLowerCase():"";var i,s,a,n,o,h=this.comp.renderedFrame,l=this.keyframes,p=l[0].t;if(h>=p)return this.pv;if(r?s=p+(i=e?Math.abs(this.elem.comp.globalData.frameRate*e):Math.max(0,this.elem.data.op-p)):((!e||e>l.length-1)&&(e=l.length-1),i=(s=l[e].t)-p),"pingpong"===t){if(Math.floor((p-h)/i)%2==0)return this.getValueAtTime(((p-h)%i+p)/this.comp.globalData.frameRate,0)}else{if("offset"===t){var f=this.getValueAtTime(p/this.comp.globalData.frameRate,0),c=this.getValueAtTime(s/this.comp.globalData.frameRate,0),m=this.getValueAtTime((i-(p-h)%i+p)/this.comp.globalData.frameRate,0),u=Math.floor((p-h)/i)+1;if(this.pv.length){for(n=(o=new Array(f.length)).length,a=0;a<n;a+=1)o[a]=m[a]-(c[a]-f[a])*u;return o}return m-(c-f)*u}if("continue"===t){var d=this.getValueAtTime(p/this.comp.globalData.frameRate,0),y=this.getValueAtTime((p+.001)/this.comp.globalData.frameRate,0);if(this.pv.length){for(n=(o=new Array(d.length)).length,a=0;a<n;a+=1)o[a]=d[a]+(d[a]-y[a])*(p-h)/.001;return o}return d+(d-y)*(p-h)/.001}}return this.getValueAtTime((i-((p-h)%i+p))/this.comp.globalData.frameRate,0)}function r(t,e){if(!this.k)return this.pv;if(t=.5*(t||.4),(e=Math.floor(e||5))<=1)return this.pv;var r,i,s=this.comp.renderedFrame/this.comp.globalData.frameRate,a=s-t,n=e>1?(s+t-a)/(e-1):1,o=0,h=0;for(r=this.pv.length?createTypedArray("float32",this.pv.length):0;o<e;){if(i=this.getValueAtTime(a+o*n),this.pv.length)for(h=0;h<this.pv.length;h+=1)r[h]+=i[h];else r+=i;o+=1}if(this.pv.length)for(h=0;h<this.pv.length;h+=1)r[h]/=e;else r/=e;return r}function i(t){this._transformCachingAtTime||(this._transformCachingAtTime={v:new Matrix});var e=this._transformCachingAtTime.v;if(e.cloneFromProps(this.pre.props),this.appliedTransformations<1){var r=this.a.getValueAtTime(t);e.translate(-r[0]*this.a.mult,-r[1]*this.a.mult,r[2]*this.a.mult)}if(this.appliedTransformations<2){var i=this.s.getValueAtTime(t);e.scale(i[0]*this.s.mult,i[1]*this.s.mult,i[2]*this.s.mult)}if(this.sk&&this.appliedTransformations<3){var s=this.sk.getValueAtTime(t),a=this.sa.getValueAtTime(t);e.skewFromAxis(-s*this.sk.mult,a*this.sa.mult)}if(this.r&&this.appliedTransformations<4){var n=this.r.getValueAtTime(t);e.rotate(-n*this.r.mult)}else if(!this.r&&this.appliedTransformations<4){var o=this.rz.getValueAtTime(t),h=this.ry.getValueAtTime(t),l=this.rx.getValueAtTime(t),p=this.or.getValueAtTime(t);e.rotateZ(-o*this.rz.mult).rotateY(h*this.ry.mult).rotateX(l*this.rx.mult).rotateZ(-p[2]*this.or.mult).rotateY(p[1]*this.or.mult).rotateX(p[0]*this.or.mult)}if(this.data.p&&this.data.p.s){var f=this.px.getValueAtTime(t),c=this.py.getValueAtTime(t);if(this.data.p.z){var m=this.pz.getValueAtTime(t);e.translate(f*this.px.mult,c*this.py.mult,-m*this.pz.mult)}else e.translate(f*this.px.mult,c*this.py.mult,0)}else{var u=this.p.getValueAtTime(t);e.translate(u[0]*this.p.mult,u[1]*this.p.mult,-u[2]*this.p.mult)}return e}function s(){return this.v.clone(new Matrix)}var a=TransformPropertyFactory.getTransformProperty;TransformPropertyFactory.getTransformProperty=function(t,e,r){var n=a(t,e,r);return n.dynamicProperties.length?n.getValueAtTime=i.bind(n):n.getValueAtTime=s.bind(n),n.setGroupProperty=expressionHelpers.setGroupProperty,n};var n=PropertyFactory.getProp;PropertyFactory.getProp=function(i,s,a,o,h){var l=n(i,s,a,o,h);l.kf?l.getValueAtTime=expressionHelpers.getValueAtTime.bind(l):l.getValueAtTime=expressionHelpers.getStaticValueAtTime.bind(l),l.setGroupProperty=expressionHelpers.setGroupProperty,l.loopOut=t,l.loopIn=e,l.smooth=r,l.getVelocityAtTime=expressionHelpers.getVelocityAtTime.bind(l),l.getSpeedAtTime=expressionHelpers.getSpeedAtTime.bind(l),l.numKeys=1===s.a?s.k.length:0,l.propertyIndex=s.ix;var p=0;return 0!==a&&(p=createTypedArray("float32",1===s.a?s.k[0].s.length:s.k.length)),l._cachingAtTime={lastFrame:initialDefaultFrame,lastIndex:0,value:p},expressionHelpers.searchExpressions(i,s,l),l.k&&h.addDynamicProperty(l),l};var o=ShapePropertyFactory.getConstructorFunction(),h=ShapePropertyFactory.getKeyframedConstructorFunction();function l(){}l.prototype={vertices:function(t,e){this.k&&this.getValue();var r=this.v;void 0!==e&&(r=this.getValueAtTime(e,0));var i,s=r._length,a=r[t],n=r.v,o=createSizedArray(s);for(i=0;i<s;i+=1)o[i]="i"===t||"o"===t?[a[i][0]-n[i][0],a[i][1]-n[i][1]]:[a[i][0],a[i][1]];return o},points:function(t){return this.vertices("v",t)},inTangents:function(t){return this.vertices("i",t)},outTangents:function(t){return this.vertices("o",t)},isClosed:function(){return this.v.c},pointOnPath:function(t,e){var r=this.v;void 0!==e&&(r=this.getValueAtTime(e,0)),this._segmentsLength||(this._segmentsLength=bez.getSegmentsLength(r));for(var i,s=this._segmentsLength,a=s.lengths,n=s.totalLength*t,o=0,h=a.length,l=0;o<h;){if(l+a[o].addedLength>n){var p=o,f=r.c&&o===h-1?0:o+1,c=(n-l)/a[o].addedLength;i=bez.getPointInSegment(r.v[p],r.v[f],r.o[p],r.i[f],c,a[o]);break}l+=a[o].addedLength,o+=1}return i||(i=r.c?[r.v[0][0],r.v[0][1]]:[r.v[r._length-1][0],r.v[r._length-1][1]]),i},vectorOnPath:function(t,e,r){1==t?t=this.v.c:0==t&&(t=.999);var i=this.pointOnPath(t,e),s=this.pointOnPath(t+.001,e),a=s[0]-i[0],n=s[1]-i[1],o=Math.sqrt(Math.pow(a,2)+Math.pow(n,2));return 0===o?[0,0]:"tangent"===r?[a/o,n/o]:[-n/o,a/o]},tangentOnPath:function(t,e){return this.vectorOnPath(t,e,"tangent")},normalOnPath:function(t,e){return this.vectorOnPath(t,e,"normal")},setGroupProperty:expressionHelpers.setGroupProperty,getValueAtTime:expressionHelpers.getStaticValueAtTime},extendPrototype([l],o),extendPrototype([l],h),h.prototype.getValueAtTime=function(t){return this._cachingAtTime||(this._cachingAtTime={shapeValue:shapePool.clone(this.pv),lastIndex:0,lastTime:initialDefaultFrame}),t*=this.elem.globalData.frameRate,(t-=this.offsetTime)!==this._cachingAtTime.lastTime&&(this._cachingAtTime.lastIndex=this._cachingAtTime.lastTime<t?this._caching.lastIndex:0,this._cachingAtTime.lastTime=t,this.interpolateShape(t,this._cachingAtTime.shapeValue,this._cachingAtTime)),this._cachingAtTime.shapeValue},h.prototype.initiateExpression=ExpressionManager.initiateExpression;var p=ShapePropertyFactory.getShapeProp;ShapePropertyFactory.getShapeProp=function(t,e,r,i,s){var a=p(t,e,r,i,s);return a.propertyIndex=e.ix,a.lock=!1,3===r?expressionHelpers.searchExpressions(t,e.pt,a):4===r&&expressionHelpers.searchExpressions(t,e.ks,a),a.k&&t.addDynamicProperty(a),a}}function initialize$1(){addPropertyDecorator()}function addDecorator(){TextProperty.prototype.getExpressionValue=function(t,e){var r=this.calculateExpression(e);if(t.t!==r){var i={};return this.copyData(i,t),i.t=r.toString(),i.__complete=!1,i}return t},TextProperty.prototype.searchProperty=function(){var t=this.searchKeyframes(),e=this.searchExpressions();return this.kf=t||e,this.kf},TextProperty.prototype.searchExpressions=function(){return this.data.d.x?(this.calculateExpression=ExpressionManager.initiateExpression.bind(this)(this.elem,this.data.d,this),this.addEffect(this.getExpressionValue.bind(this)),!0):null}}function initialize(){addDecorator()}function SVGComposableEffect(){}SVGComposableEffect.prototype={createMergeNode:function(t,e){var r,i,s=createNS("feMerge");for(s.setAttribute("result",t),i=0;i<e.length;i+=1)(r=createNS("feMergeNode")).setAttribute("in",e[i]),s.appendChild(r),s.appendChild(r);return s}};var linearFilterValue="0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";function SVGTintFilter(t,e,r,i,s){this.filterManager=e;var a=createNS("feColorMatrix");a.setAttribute("type","matrix"),a.setAttribute("color-interpolation-filters","linearRGB"),a.setAttribute("values",linearFilterValue+" 1 0"),this.linearFilter=a,a.setAttribute("result",i+"_tint_1"),t.appendChild(a),(a=createNS("feColorMatrix")).setAttribute("type","matrix"),a.setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("values","1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),a.setAttribute("result",i+"_tint_2"),t.appendChild(a),this.matrixFilter=a;var n=this.createMergeNode(i,[s,i+"_tint_1",i+"_tint_2"]);t.appendChild(n)}function SVGFillFilter(t,e,r,i){this.filterManager=e;var s=createNS("feColorMatrix");s.setAttribute("type","matrix"),s.setAttribute("color-interpolation-filters","sRGB"),s.setAttribute("values","1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),s.setAttribute("result",i),t.appendChild(s),this.matrixFilter=s}function SVGStrokeEffect(t,e,r){this.initialized=!1,this.filterManager=e,this.elem=r,this.paths=[]}function SVGTritoneFilter(t,e,r,i){this.filterManager=e;var s=createNS("feColorMatrix");s.setAttribute("type","matrix"),s.setAttribute("color-interpolation-filters","linearRGB"),s.setAttribute("values","0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"),t.appendChild(s);var a=createNS("feComponentTransfer");a.setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("result",i),this.matrixFilter=a;var n=createNS("feFuncR");n.setAttribute("type","table"),a.appendChild(n),this.feFuncR=n;var o=createNS("feFuncG");o.setAttribute("type","table"),a.appendChild(o),this.feFuncG=o;var h=createNS("feFuncB");h.setAttribute("type","table"),a.appendChild(h),this.feFuncB=h,t.appendChild(a)}function SVGProLevelsFilter(t,e,r,i){this.filterManager=e;var s=this.filterManager.effectElements,a=createNS("feComponentTransfer");(s[10].p.k||0!==s[10].p.v||s[11].p.k||1!==s[11].p.v||s[12].p.k||1!==s[12].p.v||s[13].p.k||0!==s[13].p.v||s[14].p.k||1!==s[14].p.v)&&(this.feFuncR=this.createFeFunc("feFuncR",a)),(s[17].p.k||0!==s[17].p.v||s[18].p.k||1!==s[18].p.v||s[19].p.k||1!==s[19].p.v||s[20].p.k||0!==s[20].p.v||s[21].p.k||1!==s[21].p.v)&&(this.feFuncG=this.createFeFunc("feFuncG",a)),(s[24].p.k||0!==s[24].p.v||s[25].p.k||1!==s[25].p.v||s[26].p.k||1!==s[26].p.v||s[27].p.k||0!==s[27].p.v||s[28].p.k||1!==s[28].p.v)&&(this.feFuncB=this.createFeFunc("feFuncB",a)),(s[31].p.k||0!==s[31].p.v||s[32].p.k||1!==s[32].p.v||s[33].p.k||1!==s[33].p.v||s[34].p.k||0!==s[34].p.v||s[35].p.k||1!==s[35].p.v)&&(this.feFuncA=this.createFeFunc("feFuncA",a)),(this.feFuncR||this.feFuncG||this.feFuncB||this.feFuncA)&&(a.setAttribute("color-interpolation-filters","sRGB"),t.appendChild(a)),(s[3].p.k||0!==s[3].p.v||s[4].p.k||1!==s[4].p.v||s[5].p.k||1!==s[5].p.v||s[6].p.k||0!==s[6].p.v||s[7].p.k||1!==s[7].p.v)&&((a=createNS("feComponentTransfer")).setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("result",i),t.appendChild(a),this.feFuncRComposed=this.createFeFunc("feFuncR",a),this.feFuncGComposed=this.createFeFunc("feFuncG",a),this.feFuncBComposed=this.createFeFunc("feFuncB",a))}function SVGDropShadowEffect(t,e,r,i,s){var a=e.container.globalData.renderConfig.filterSize,n=e.data.fs||a;t.setAttribute("x",n.x||a.x),t.setAttribute("y",n.y||a.y),t.setAttribute("width",n.width||a.width),t.setAttribute("height",n.height||a.height),this.filterManager=e;var o=createNS("feGaussianBlur");o.setAttribute("in","SourceAlpha"),o.setAttribute("result",i+"_drop_shadow_1"),o.setAttribute("stdDeviation","0"),this.feGaussianBlur=o,t.appendChild(o);var h=createNS("feOffset");h.setAttribute("dx","25"),h.setAttribute("dy","0"),h.setAttribute("in",i+"_drop_shadow_1"),h.setAttribute("result",i+"_drop_shadow_2"),this.feOffset=h,t.appendChild(h);var l=createNS("feFlood");l.setAttribute("flood-color","#00ff00"),l.setAttribute("flood-opacity","1"),l.setAttribute("result",i+"_drop_shadow_3"),this.feFlood=l,t.appendChild(l);var p=createNS("feComposite");p.setAttribute("in",i+"_drop_shadow_3"),p.setAttribute("in2",i+"_drop_shadow_2"),p.setAttribute("operator","in"),p.setAttribute("result",i+"_drop_shadow_4"),t.appendChild(p);var f=this.createMergeNode(i,[i+"_drop_shadow_4",s]);t.appendChild(f)}extendPrototype([SVGComposableEffect],SVGTintFilter),SVGTintFilter.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){var e=this.filterManager.effectElements[0].p.v,r=this.filterManager.effectElements[1].p.v,i=this.filterManager.effectElements[2].p.v/100;this.linearFilter.setAttribute("values",linearFilterValue+" "+i+" 0"),this.matrixFilter.setAttribute("values",r[0]-e[0]+" 0 0 0 "+e[0]+" "+(r[1]-e[1])+" 0 0 0 "+e[1]+" "+(r[2]-e[2])+" 0 0 0 "+e[2]+" 0 0 0 1 0")}},SVGFillFilter.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){var e=this.filterManager.effectElements[2].p.v,r=this.filterManager.effectElements[6].p.v;this.matrixFilter.setAttribute("values","0 0 0 0 "+e[0]+" 0 0 0 0 "+e[1]+" 0 0 0 0 "+e[2]+" 0 0 0 "+r+" 0")}},SVGStrokeEffect.prototype.initialize=function(){var t,e,r,i,s=this.elem.layerElement.children||this.elem.layerElement.childNodes;for(1===this.filterManager.effectElements[1].p.v?(i=this.elem.maskManager.masksProperties.length,r=0):i=(r=this.filterManager.effectElements[0].p.v-1)+1,(e=createNS("g")).setAttribute("fill","none"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-dashoffset",1);r<i;r+=1)t=createNS("path"),e.appendChild(t),this.paths.push({p:t,m:r});if(3===this.filterManager.effectElements[10].p.v){var a=createNS("mask"),n=createElementID();a.setAttribute("id",n),a.setAttribute("mask-type","alpha"),a.appendChild(e),this.elem.globalData.defs.appendChild(a);var o=createNS("g");for(o.setAttribute("mask","url("+getLocationHref()+"#"+n+")");s[0];)o.appendChild(s[0]);this.elem.layerElement.appendChild(o),this.masker=a,e.setAttribute("stroke","#fff")}else if(1===this.filterManager.effectElements[10].p.v||2===this.filterManager.effectElements[10].p.v){if(2===this.filterManager.effectElements[10].p.v)for(s=this.elem.layerElement.children||this.elem.layerElement.childNodes;s.length;)this.elem.layerElement.removeChild(s[0]);this.elem.layerElement.appendChild(e),this.elem.layerElement.removeAttribute("mask"),e.setAttribute("stroke","#fff")}this.initialized=!0,this.pathMasker=e},SVGStrokeEffect.prototype.renderFrame=function(t){this.initialized||this.initialize();var e,r,i,s=this.paths.length;for(e=0;e<s;e+=1)if(-1!==this.paths[e].m&&(r=this.elem.maskManager.viewData[this.paths[e].m],i=this.paths[e].p,(t||this.filterManager._mdf||r.prop._mdf)&&i.setAttribute("d",r.lastPath),t||this.filterManager.effectElements[9].p._mdf||this.filterManager.effectElements[4].p._mdf||this.filterManager.effectElements[7].p._mdf||this.filterManager.effectElements[8].p._mdf||r.prop._mdf)){var a;if(0!==this.filterManager.effectElements[7].p.v||100!==this.filterManager.effectElements[8].p.v){var n=.01*Math.min(this.filterManager.effectElements[7].p.v,this.filterManager.effectElements[8].p.v),o=.01*Math.max(this.filterManager.effectElements[7].p.v,this.filterManager.effectElements[8].p.v),h=i.getTotalLength();a="0 0 0 "+h*n+" ";var l,p=h*(o-n),f=1+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01,c=Math.floor(p/f);for(l=0;l<c;l+=1)a+="1 "+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01+" ";a+="0 "+10*h+" 0 0"}else a="1 "+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01;i.setAttribute("stroke-dasharray",a)}if((t||this.filterManager.effectElements[4].p._mdf)&&this.pathMasker.setAttribute("stroke-width",2*this.filterManager.effectElements[4].p.v),(t||this.filterManager.effectElements[6].p._mdf)&&this.pathMasker.setAttribute("opacity",this.filterManager.effectElements[6].p.v),(1===this.filterManager.effectElements[10].p.v||2===this.filterManager.effectElements[10].p.v)&&(t||this.filterManager.effectElements[3].p._mdf)){var m=this.filterManager.effectElements[3].p.v;this.pathMasker.setAttribute("stroke","rgb("+bmFloor(255*m[0])+","+bmFloor(255*m[1])+","+bmFloor(255*m[2])+")")}},SVGTritoneFilter.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){var e=this.filterManager.effectElements[0].p.v,r=this.filterManager.effectElements[1].p.v,i=this.filterManager.effectElements[2].p.v,s=i[0]+" "+r[0]+" "+e[0],a=i[1]+" "+r[1]+" "+e[1],n=i[2]+" "+r[2]+" "+e[2];this.feFuncR.setAttribute("tableValues",s),this.feFuncG.setAttribute("tableValues",a),this.feFuncB.setAttribute("tableValues",n)}},SVGProLevelsFilter.prototype.createFeFunc=function(t,e){var r=createNS(t);return r.setAttribute("type","table"),e.appendChild(r),r},SVGProLevelsFilter.prototype.getTableValue=function(t,e,r,i,s){for(var a,n,o=0,h=Math.min(t,e),l=Math.max(t,e),p=Array.call(null,{length:256}),f=0,c=s-i,m=e-t;o<=256;)n=(a=o/256)<=h?m<0?s:i:a>=l?m<0?i:s:i+c*Math.pow((a-t)/m,1/r),p[f]=n,f+=1,o+=256/255;return p.join(" ")},SVGProLevelsFilter.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){var e,r=this.filterManager.effectElements;this.feFuncRComposed&&(t||r[3].p._mdf||r[4].p._mdf||r[5].p._mdf||r[6].p._mdf||r[7].p._mdf)&&(e=this.getTableValue(r[3].p.v,r[4].p.v,r[5].p.v,r[6].p.v,r[7].p.v),this.feFuncRComposed.setAttribute("tableValues",e),this.feFuncGComposed.setAttribute("tableValues",e),this.feFuncBComposed.setAttribute("tableValues",e)),this.feFuncR&&(t||r[10].p._mdf||r[11].p._mdf||r[12].p._mdf||r[13].p._mdf||r[14].p._mdf)&&(e=this.getTableValue(r[10].p.v,r[11].p.v,r[12].p.v,r[13].p.v,r[14].p.v),this.feFuncR.setAttribute("tableValues",e)),this.feFuncG&&(t||r[17].p._mdf||r[18].p._mdf||r[19].p._mdf||r[20].p._mdf||r[21].p._mdf)&&(e=this.getTableValue(r[17].p.v,r[18].p.v,r[19].p.v,r[20].p.v,r[21].p.v),this.feFuncG.setAttribute("tableValues",e)),this.feFuncB&&(t||r[24].p._mdf||r[25].p._mdf||r[26].p._mdf||r[27].p._mdf||r[28].p._mdf)&&(e=this.getTableValue(r[24].p.v,r[25].p.v,r[26].p.v,r[27].p.v,r[28].p.v),this.feFuncB.setAttribute("tableValues",e)),this.feFuncA&&(t||r[31].p._mdf||r[32].p._mdf||r[33].p._mdf||r[34].p._mdf||r[35].p._mdf)&&(e=this.getTableValue(r[31].p.v,r[32].p.v,r[33].p.v,r[34].p.v,r[35].p.v),this.feFuncA.setAttribute("tableValues",e))}},extendPrototype([SVGComposableEffect],SVGDropShadowEffect),SVGDropShadowEffect.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){if((t||this.filterManager.effectElements[4].p._mdf)&&this.feGaussianBlur.setAttribute("stdDeviation",this.filterManager.effectElements[4].p.v/4),t||this.filterManager.effectElements[0].p._mdf){var e=this.filterManager.effectElements[0].p.v;this.feFlood.setAttribute("flood-color",rgbToHex(Math.round(255*e[0]),Math.round(255*e[1]),Math.round(255*e[2])))}if((t||this.filterManager.effectElements[1].p._mdf)&&this.feFlood.setAttribute("flood-opacity",this.filterManager.effectElements[1].p.v/255),t||this.filterManager.effectElements[2].p._mdf||this.filterManager.effectElements[3].p._mdf){var r=this.filterManager.effectElements[3].p.v,i=(this.filterManager.effectElements[2].p.v-90)*degToRads,s=r*Math.cos(i),a=r*Math.sin(i);this.feOffset.setAttribute("dx",s),this.feOffset.setAttribute("dy",a)}}};var _svgMatteSymbols=[];function SVGMatte3Effect(t,e,r){this.initialized=!1,this.filterManager=e,this.filterElem=t,this.elem=r,r.matteElement=createNS("g"),r.matteElement.appendChild(r.layerElement),r.matteElement.appendChild(r.transformedElement),r.baseElement=r.matteElement}function SVGGaussianBlurEffect(t,e,r,i){t.setAttribute("x","-100%"),t.setAttribute("y","-100%"),t.setAttribute("width","300%"),t.setAttribute("height","300%"),this.filterManager=e;var s=createNS("feGaussianBlur");s.setAttribute("result",i),t.appendChild(s),this.feGaussianBlur=s}function TransformEffect(){}function SVGTransformEffect(t,e){this.init(e)}function CVTransformEffect(t){this.init(t)}return SVGMatte3Effect.prototype.findSymbol=function(t){for(var e=0,r=_svgMatteSymbols.length;e<r;){if(_svgMatteSymbols[e]===t)return _svgMatteSymbols[e];e+=1}return null},SVGMatte3Effect.prototype.replaceInParent=function(t,e){var r=t.layerElement.parentNode;if(r){for(var i=r.children,s=0,a=i.length;s<a&&i[s]!==t.layerElement;)s+=1;var n;s<=a-2&&(n=i[s+1]);var o=createNS("use");o.setAttribute("href","#"+e),n?r.insertBefore(o,n):r.appendChild(o)}},SVGMatte3Effect.prototype.setElementAsMask=function(t,e){if(!this.findSymbol(e)){var r=createElementID(),i=createNS("mask");i.setAttribute("id",e.layerId),i.setAttribute("mask-type","alpha"),_svgMatteSymbols.push(e);var s=t.globalData.defs;s.appendChild(i);var a=createNS("symbol");a.setAttribute("id",r),this.replaceInParent(e,r),a.appendChild(e.layerElement),s.appendChild(a);var n=createNS("use");n.setAttribute("href","#"+r),i.appendChild(n),e.data.hd=!1,e.show()}t.setMatte(e.layerId)},SVGMatte3Effect.prototype.initialize=function(){for(var t=this.filterManager.effectElements[0].p.v,e=this.elem.comp.elements,r=0,i=e.length;r<i;)e[r]&&e[r].data.ind===t&&this.setElementAsMask(this.elem,e[r]),r+=1;this.initialized=!0},SVGMatte3Effect.prototype.renderFrame=function(){this.initialized||this.initialize()},SVGGaussianBlurEffect.prototype.renderFrame=function(t){if(t||this.filterManager._mdf){var e=.3*this.filterManager.effectElements[0].p.v,r=this.filterManager.effectElements[1].p.v,i=3==r?0:e,s=2==r?0:e;this.feGaussianBlur.setAttribute("stdDeviation",i+" "+s);var a=1==this.filterManager.effectElements[2].p.v?"wrap":"duplicate";this.feGaussianBlur.setAttribute("edgeMode",a)}},TransformEffect.prototype.init=function(t){this.effectsManager=t,this.type=effectTypes.TRANSFORM_EFFECT,this.matrix=new Matrix,this.opacity=-1,this._mdf=!1,this._opMdf=!1},TransformEffect.prototype.renderFrame=function(t){if(this._opMdf=!1,this._mdf=!1,t||this.effectsManager._mdf){var e=this.effectsManager.effectElements,r=e[0].p.v,i=e[1].p.v,s=1===e[2].p.v,a=e[3].p.v,n=s?a:e[4].p.v,o=e[5].p.v,h=e[6].p.v,l=e[7].p.v;this.matrix.reset(),this.matrix.translate(-r[0],-r[1],r[2]),this.matrix.scale(.01*n,.01*a,1),this.matrix.rotate(-l*degToRads),this.matrix.skewFromAxis(-o*degToRads,(h+90)*degToRads),this.matrix.translate(i[0],i[1],0),this._mdf=!0,this.opacity!==e[8].p.v&&(this.opacity=e[8].p.v,this._opMdf=!0)}},extendPrototype([TransformEffect],SVGTransformEffect),extendPrototype([TransformEffect],CVTransformEffect),registerRenderer("canvas",CanvasRenderer),registerRenderer("html",HybridRenderer),registerRenderer("svg",SVGRenderer),ShapeModifiers.registerModifier("tm",TrimModifier),ShapeModifiers.registerModifier("pb",PuckerAndBloatModifier),ShapeModifiers.registerModifier("rp",RepeaterModifier),ShapeModifiers.registerModifier("rd",RoundCornersModifier),ShapeModifiers.registerModifier("zz",ZigZagModifier),ShapeModifiers.registerModifier("op",OffsetPathModifier),setExpressionsPlugin(Expressions),setExpressionInterfaces(getInterface),initialize$1(),initialize(),registerEffect$1(20,SVGTintFilter,!0),registerEffect$1(21,SVGFillFilter,!0),registerEffect$1(22,SVGStrokeEffect,!1),registerEffect$1(23,SVGTritoneFilter,!0),registerEffect$1(24,SVGProLevelsFilter,!0),registerEffect$1(25,SVGDropShadowEffect,!0),registerEffect$1(28,SVGMatte3Effect,!1),registerEffect$1(29,SVGGaussianBlurEffect,!0),registerEffect$1(35,SVGTransformEffect,!1),registerEffect(35,CVTransformEffect),lottie}))},"9d88":function(t,e,r){(function(t,i){var s;!function(a){e&&e.nodeType,t&&t.nodeType;var n="object"==_typeof3(i)&&i;n.global===n||n.window===n||n.self;var o,h=2147483647,l=36,p=/^xn--/,f=/[^\x20-\x7E]/,c=/[\x2E\u3002\uFF0E\uFF61]/g,m={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},u=Math.floor,d=String.fromCharCode;function y(t){throw new RangeError(m[t])}function g(t,e){for(var r=t.length,i=[];r--;)i[r]=e(t[r]);return i}function v(t,e){var r=t.split("@"),i="";return r.length>1&&(i=r[0]+"@",t=r[1]),i+g((t=t.replace(c,".")).split("."),e).join(".")}function b(t){for(var e,r,i=[],s=0,a=t.length;s<a;)(e=t.charCodeAt(s++))>=55296&&e<=56319&&s<a?56320==(64512&(r=t.charCodeAt(s++)))?i.push(((1023&e)<<10)+(1023&r)+65536):(i.push(e),s--):i.push(e);return i}function x(t){return g(t,(function(t){var e="";return t>65535&&(e+=d((t-=65536)>>>10&1023|55296),t=56320|1023&t),e+=d(t)})).join("")}function P(t){return t-48<10?t-22:t-65<26?t-65:t-97<26?t-97:l}function S(t,e){return t+22+75*(t<26)-((0!=e)<<5)}function E(t,e,r){var i=0;for(t=r?u(t/700):t>>1,t+=u(t/e);t>455;i+=l)t=u(t/35);return u(i+36*t/(t+38))}function C(t){var e,r,i,s,a,n,o,p,f,c,m=[],d=t.length,g=0,v=128,b=72;for((r=t.lastIndexOf("-"))<0&&(r=0),i=0;i<r;++i)t.charCodeAt(i)>=128&&y("not-basic"),m.push(t.charCodeAt(i));for(s=r>0?r+1:0;s<d;){for(a=g,n=1,o=l;s>=d&&y("invalid-input"),((p=P(t.charCodeAt(s++)))>=l||p>u((h-g)/n))&&y("overflow"),g+=p*n,!(p<(f=o<=b?1:o>=b+26?26:o-b));o+=l)n>u(h/(c=l-f))&&y("overflow"),n*=c;b=E(g-a,e=m.length+1,0==a),u(g/e)>h-v&&y("overflow"),v+=u(g/e),g%=e,m.splice(g++,0,v)}return x(m)}function _(t){var e,r,i,s,a,n,o,p,f,c,m,g,v,x,P,C=[];for(g=(t=b(t)).length,e=128,r=0,a=72,n=0;n<g;++n)(m=t[n])<128&&C.push(d(m));for(i=s=C.length,s&&C.push("-");i<g;){for(o=h,n=0;n<g;++n)(m=t[n])>=e&&m<o&&(o=m);for(o-e>u((h-r)/(v=i+1))&&y("overflow"),r+=(o-e)*v,e=o,n=0;n<g;++n)if((m=t[n])<e&&++r>h&&y("overflow"),m==e){for(p=r,f=l;!(p<(c=f<=a?1:f>=a+26?26:f-a));f+=l)P=p-c,x=l-c,C.push(d(S(c+P%x,0))),p=u(P/x);C.push(d(S(p,0))),a=E(r,v,i==s),r=0,++i}++r,++e}return C.join("")}o={version:"1.4.1",ucs2:{decode:b,encode:x},decode:C,encode:_,toASCII:function(t){return v(t,(function(t){return f.test(t)?"xn--"+_(t):t}))},toUnicode:function(t){return v(t,(function(t){return p.test(t)?C(t.slice(4).toLowerCase()):t}))}},void 0!==(s=function(){return o}.call(e,r,e,t))&&(t.exports=s)}()}).call(this,r("62e4")(t),r("c8ba"))},a5e9:function(t,e,r){r.d(e,"a",(function(){return o}));var i=r("fc2c"),s=(r.n(i),r("9051")),a=function(){var t;return"mp"===(null===s.e||void 0===s.e?void 0:s.e.ENV)?Object.assign({},null===(t=null===s.e||void 0===s.e?void 0:s.e.getCurRouteInfo())||void 0===t?void 0:t.query)||{}:Object.assign({},function(){var t=location.href,e={},r=[],i=t.split("?");if(1===i.length)return e;(i=i.slice(1)).forEach((function(t){r=r.concat(t.split("&"))}));for(var s=null,a=0;a<r.length;a++)if((s=r[a].split("="))[0].length>0){var n=r[a].substring(s[0].length+1);-1!==n.indexOf("#")&&(n=n.split("#")[0]),e[s[0]]=decodeURIComponent(n)}return e}())||{}},n="1"===a().lite,o=function(t){var e=t.conf,r=n&&e.link_lite_undone?e.link_lite_undone:e.link_undone,s={act_id:t.id,act_tid:t.tid,act_actid:t.actid,stat_data:a().stat||a().stat_data||"",act_url:encodeURIComponent(location.href),act_tasktype:"custom"},o=i.urltools.param.make(s);setTimeout((function(){null!=window&&window.$location&&(window.$location.href="".concat(r,"?").concat(o))}),300)}},e334:function(t,e,r){function i(t){return(i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function s(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,i)}return r}function a(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?s(Object(r),!0).forEach((function(e){n(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function n(t,e,r){return(e=function(t){var e=function(t,e){if("object"!==i(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var s=r.call(t,e||"default");if("object"!==i(s))return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===i(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}var o={logo:"https://wzq.gtimg.com/resource/images/66005d6da694ff953b1e2e6f084f5d4a.png",countdown:{logo:"https://wzq.gtimg.com/image/activity/icon-count.png"},snackbar:{button:{text:"更多福利"},text:function(t){var e=t.reward_desc,r=t.rewardDesc;return'已获得<span style="color:#ff891e">'.concat(e||r||"奖励","</span>")},duration:3},guide:{duration:1.2},bubble:{duration:3,closable:!0}};e.a={default:o,1124:a(a({},o),{},{snackbar:{button:{text:"返回活动"},text:function(t){var e=t.reward_desc;return'已获得<span style="color:#ff891e">'.concat(e||"奖励","</span>")},duration:5}}),1134:a(a({},o),{},{snackbar:{button:{text:"返回活动"},text:function(t){var e=t.reward_desc;return'已获得<span style="color:#ff891e">'.concat(e||"奖励","</span>")},duration:5}})}}}])}();
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/st-act-task/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/st-choose-recommend/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-choose-recommend/common/vendor"],{"527eb":function(e,t,n){n.d(t,"a",(function(){return B}));var r,i,a=n("a34a"),c=n.n(a),o=n("ed09"),u=n("9051"),s=n("5f03"),l=n("57fb"),d=n("28c0"),f=n("a78e"),v=(n.n(f),"https://wzq.tenpay.com/"),h="https://proxy.finance.qq.com/";(i=r||(r={})).GET="GET",i.POST="POST";var p,b,k,g,m=wx.getStorageSync("_qluin"),x=wx.getStorageSync("_qlskey"),y="wzqxcx",_="wx9cf8c670ebd68ce4",E="user_stock_recommendation",w=function(e,t){return u.e.request("".concat(v,"svr/user/user_service/set_user_label_sets"),r.POST,{label_set_name:E,type:t,labels:e}).then((function(e){return e})).catch((function(e){return e}))},O=function(){return u.e.request("".concat(h,"ifzqgtimg/appstock/fund/lct/watchlistFirst"),r.GET,{openid:m,fskey:x,app:y,appid:_,check:11}).then((function(e){return e})).catch((function(e){return e}))},q=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[];return e.forEach((function(e){t.push({code:e,timestamp:(new Date).getTime(),grpid:"1",act:"sa"})})),u.e.request("".concat(h,"newstock/stockapp/Updstock/operseq"),r.GET,{seq:JSON.stringify(t),app:y,appid:_,openid:m,fskey:x,check:11})},T=function(){return u.e.request("".concat(h,"ifzqgtimg/appstock/app/HotStock/getHotStockDetail"),r.GET,{openid:m,fskey:x,app:y,appid:_,check:11,num:"5",scenes:"5",come_from:"3"}).then((function(e){return e})).catch((function(e){return e}))},S=function(){return u.e.request("".concat(h,"cgi/cgi-bin/rank/hs/getBoardRankList"),r.GET,{openid:m,fskey:x,app:y,appid:_,check:11,board_code:"aStock",sort_type:"priceRatio",direct:"down",count:5}).then((function(e){return e})).catch((function(e){return e}))},G=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return u.e.request("".concat(h,"cgi/cgi-bin/watchlist/summary"),r.GET,Object.assign({ranking_count:5},e)).then((function(e){return e})).catch((function(e){return e}))},D=function(){return u.e.request("".concat(h,"ifzqgtimg/appstock/fund/etf/marketIndexETF"),r.GET,{}).then((function(e){return e})).catch((function(e){return e}))},j=function(e){return u.e.request("".concat(h,"cgi/cgi-bin/rank/fund/getList"),r.GET,{fund_type:"inner",sort_type:"priceRatio",direct:"down",count:5,board_type:e}).then((function(e){return e})).catch((function(e){return e}))},H=function(e,t,n,r){return new(n||(n=Promise))((function(i,a){function c(e){try{u(r.next(e))}catch(e){a(e)}}function o(e){try{u(r.throw(e))}catch(e){a(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(c,o)}u((r=r.apply(e,t||[])).next())}))};!function(e){e.ALL="1",e.FUND="3",e.HS="6"}(p||(p={})),function(e){e.ZC="heavyweight",e.HOT="hotstock",e.GDN="gdnational",e.HQR="hqratio",e.GDLP="gdlowprice",e.GDC="gdcelebrity"}(b||(b={})),function(e){e.EE="easyetf",e.HE="hotetf",e.OE="outetf",e.ME="millionetf"}(k||(k={})),function(e){e.gdnational="gd000598",e.gdlowprice="gd000414",e.gdcelebrity="gd000627",e.millionetf="gd000622"}(g||(g={}));var C=!1,L=Object(o.ref)(!0),z=Object(o.ref)(!1),A=Object(o.ref)({list:[]}),I=Object(o.ref)({list:[]}),F=[{index:"stock_list_1",type:b.ZC,title:"基金重仓股",subtitle:"根据你的自选基金推荐",list:[]},{index:"stock_list_2",type:b.HOT,title:"当下最热股",subtitle:"近5分钟大家都在看",list:[]},{index:"stock_list_3",type:b.GDN,title:"国家队看好",subtitle:"国家队资金增持或新进股",list:[]},{index:"stock_list_4",type:b.HQR,title:"今日涨幅领先",subtitle:"实时更新",list:[]},{index:"stock_list_5",type:b.GDLP,title:"500强低价股",subtitle:"营收前500，收盘3~10元",list:[]},{index:"stock_list_6",type:b.GDC,title:"段永平持仓",subtitle:"旗下基金H&H披露持仓股",list:[]}],N=[{index:"stock_list_7",type:k.EE,title:"适合小白入门ETF",subtitle:"风险相对低，易理解",list:[]},{index:"stock_list_8",type:k.HE,title:"热门ETF",subtitle:"实时更新今日热门ET",list:[]},{index:"stock_list_9",type:k.OE,title:"跨境投资ETF",subtitle:"用A股账户投资全球",list:[]},{index:"stock_list_10",type:k.ME,title:"规模突破千亿ETF",subtitle:"规模突破千亿的ETF",list:[]}],P=-1,R=-1,U=null,M={},Q="market-choose-hqws-update-result",Z="market-choose-recommend-empty",J="growth-recommend-item-brow";function B(e){var t=this,n=Object(o.getCurrentInstance)().proxy||Object(o.getCurrentInstance)(),i=Object(o.computed)((function(){return e.realId===p.ALL||e.realId===p.HS?A.value:I.value}));function a(){var t,n,r,o,s,l,d,v,h=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];return H(this,void 0,void 0,c.a.mark((function m(){var y,_,E,w,q,H,C,L,z,U,M,Q,J,B,W,K,V,X,Y,$,ee,te,ne,re,ie,ae,ce,oe,ue,se,le,de,fe,ve,he,pe,be,ke,ge,me,xe,ye,_e;return c.a.wrap((function(c){for(;;)switch(c.prev=c.next){case 0:if(h&&u.e.report("yy.choose.recommend_change_click",{recommend_id:i.value.type}),e.realId!==p.FUND){c.next=58;break}if(N.length){c.next=4;break}return c.abrupt("return");case 4:if(!h||1!==N.length){c.next=7;break}return x(h),c.abrupt("return");case 7:if(y=R<N.length-1?R+1:0,_=N[y],null===(t=null==_?void 0:_.list)||void 0===t||!t.length){c.next=13;break}return R=y,I.value=_,c.abrupt("return");case 13:if(_.type!==k.EE){c.next=27;break}return c.next=16,D();case 16:if(E=c.sent,w=E.code,q=E.data,H=(q=void 0===q?{}:q).list,C=void 0===H?[]:H,0==+w&&C.length){c.next=24;break}return x(h),c.abrupt("return");case 24:N[y].list=f(C),c.next=54;break;case 27:if(_.type!==k.HE&&_.type!==k.OE){c.next=42;break}return L=_.type===k.HE?"etf_all":"etf_overseas",c.next=31,j(L);case 31:if(z=c.sent,U=z.code,M=z.data,Q=(M=void 0===M?{}:M).rank_list,J=void 0===Q?[]:Q,0==+U&&J.length){c.next=39;break}return x(h),c.abrupt("return");case 39:N[y].list=f(J),c.next=54;break;case 42:if(_.type!==k.ME){c.next=54;break}return c.next=45,G({ids:g[_.type]});case 45:if(B=c.sent,W=B.code,K=B.data,V=(K=void 0===K?{}:K).list,X=void 0===V?[]:V,0==+W&&X.length&&null!==(o=null===(r=null===(n=X[0])||void 0===n?void 0:n.ranking)||void 0===r?void 0:r.data)&&void 0!==o&&o.length){c.next=53;break}return x(h),c.abrupt("return");case 53:N[y].list=f(X[0].ranking.data);case 54:R=y,I.value=N[R],c.next=131;break;case 58:if(F.length){c.next=60;break}return c.abrupt("return");case 60:if(!h||1!==F.length){c.next=63;break}return x(h),c.abrupt("return");case 63:if(Y=P<F.length-1?P+1:0,$=F[Y],null===(s=null==$?void 0:$.list)||void 0===s||!s.length){c.next=69;break}return P=Y,A.value=$,c.abrupt("return");case 69:if($.type!==b.ZC){c.next=89;break}return c.next=72,O();case 72:if(ee=c.sent,te=ee.code,ne=ee.data,re=(ne=void 0===ne?{}:ne).fund,ie=void 0===re?{}:re,ae=ne.list,ce=void 0===ae?[]:ae,0==+te){c.next=80;break}return x(h),c.abrupt("return");case 80:if(null!=ie&&ie.name&&null!=ce&&ce.length){c.next=85;break}return F=F.slice(1),oe=F.filter((function(e){return e.type===b.ZC})),F.length&&!oe.length?a(!1):u.e.busEmit(Z,!0),c.abrupt("return");case 85:F[Y].title="".concat(null==ie?void 0:ie.name,"重仓股"),F[Y].list=f(ce),c.next=129;break;case 89:if($.type!==b.HOT){c.next=103;break}return c.next=92,T();case 92:if(ue=c.sent,se=ue.code,le=ue.data,de=(le=void 0===le?{}:le).stock,fe=void 0===de?[]:de,0==+se&&fe.length){c.next=100;break}return x(h),c.abrupt("return");case 100:F[Y].list=f(fe),c.next=129;break;case 103:if($.type!==b.GDN&&$.type!==b.GDLP&&$.type!==b.GDC){c.next=117;break}return c.next=106,G({ids:g[$.type]});case 106:if(ve=c.sent,he=ve.code,pe=ve.data,be=(pe=void 0===pe?{}:pe).list,ke=void 0===be?[]:be,0==+he&&ke.length&&null!==(v=null===(d=null===(l=ke[0])||void 0===l?void 0:l.ranking)||void 0===d?void 0:d.data)&&void 0!==v&&v.length){c.next=114;break}return x(h),c.abrupt("return");case 114:F[Y].list=f(ke[0].ranking.data),c.next=129;break;case 117:if($.type!==b.HQR){c.next=129;break}return c.next=120,S();case 120:if(ge=c.sent,me=ge.code,xe=ge.data,ye=(xe=void 0===xe?{}:xe).rank_list,_e=void 0===ye?[]:ye,0==+me&&_e.length){c.next=128;break}return x(h),c.abrupt("return");case 128:F[Y].list=f(_e);case 129:P=Y,A.value=F[P];case 131:case"end":return c.stop()}}),m)})))}function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.slice(0,5).map((function(e){var t=e.data||e,n=t.zdf,r=t.changePct,i=t.rate,a=t.name,c=t.cnName,o=t.code,u=t.jump_code,s=t.symbol,l=u||o||s;return h(M[l]||n||r||i,l,a||c)}))}function h(t,n,r){var i,a=n.slice(0,2);return("ft"===a||"cs"===a)&&(a="hqzhi"),{symbol:n,name:r,zdf:m(t),marketIcon:a,add:null===(i=e.scodeList)||void 0===i?void 0:i.includes(n)}}function m(e){var t=e;return t.includes("+")||(t="".concat(t>0?"+":"").concat(t)),t}function x(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];e?u.e.toast("暂无推荐数据啦~","none"):u.e.busEmit(Z,!0)}function y(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.list,n=void 0===t?[]:t,r=e.isInit,i=void 0!==r&&r;!z.value||!n.length||(M={},n.forEach((function(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n="",r="";i?(n=t.chooseSymbol,r=null==t?void 0:t.zdf):(n=null==t?void 0:t.symbol,r=null===(e=null==t?void 0:t.data)||void 0===e?void 0:e[32]),n&&void 0!==r&&(M[n]=r)})),Object.keys(M).length&&(_(A.value.list,i),_(I.value.list,i)))}function _(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];e.forEach((function(e){var n,r=t?e.symbol:null===(n=e.symbol)||void 0===n?void 0:n.replace(".OQ",""),i=M[r];i&&(e.zdf=m(i))}))}function B(){var e,t;null!==(t=null===(e=i.value)||void 0===e?void 0:e.list)&&void 0!==t&&t.length?W():a(!1)}function W(){var t,n=(null===(t=i.value)||void 0===t?void 0:t.list)||[];e.isCurrent&&n.length&&u.e.busEmit("market-choose-hqws-update-stock",n)}function K(){u.e.busOff(Q,y),u.e.busOn(Q,y)}return function(){var t;H(this,void 0,void 0,c.a.mark((function n(){var i,a,o,s,l,d,f,h,b,k,g;return c.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!C){n.next=3;break}return z.value&&(K(),B()),n.abrupt("return");case 3:if(e.realId!==p.ALL){n.next=39;break}return i=e.scodeList||[],n.next=7,u.e.request("".concat(v,"svr/user/user_service/query_user_label_sets"),r.GET,{label_set_name:E}).then((function(e){return e})).catch((function(e){return e}));case 7:if(a=n.sent,o=a.retcode,s=a.labels,l=void 0===s?[]:s,C=!0,0==+o){n.next=15;break}return u.e.busEmit(Z,!0),n.abrupt("return");case 15:if(d=!1,f=[],h=[],l.forEach((function(e){var t=e.name,n=e.is_seted;if("seted"===t)d=n;else{var r=t.replace("stock_list_","");n&&(+r<7?f.push(t):h.push(t))}})),F=F.filter((function(e){return!f.includes(e.index)})),N=N.filter((function(e){return!h.includes(e.index)})),F.length||N.length&&i.length){n.next=24;break}return u.e.busEmit(Z,!0),n.abrupt("return");case 24:if(!(d&&i.length>=7)){n.next=29;break}return u.e.busEmit(Z,!0),n.next=28,w("seted",0);case 28:return n.abrupt("return");case 29:if(d){n.next=36;break}if(b=2===i.length&&2===(null===(t=null==i?void 0:i.filter((function(e){return"sz399001"==e||"sh000001"==e})))||void 0===t?void 0:t.length),k=0===i.length,b||k){n.next=35;break}return u.e.busEmit(Z,!0),n.abrupt("return");case 35:w("seted",1);case 36:(g=u.e.getStorage("growth-recommend-item-brow")||[]).length&&(F.forEach((function(e,t){!g.includes(e.index)&&P<0&&(P=t-1)})),N.forEach((function(e,t){!g.includes(e.index)&&R<0&&(R=t-1)}))),z.value=!0;case 39:case"end":return n.stop()}}),n)})))}(),Object(o.watch)((function(){return z.value}),(function(t){!t||!e.isCurrent||(a(!1),K(),u.e.busEmit(Z,!1))})),Object(o.watch)((function(){return e.isCurrent}),(function(e){return H(t,void 0,void 0,c.a.mark((function t(){return c.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e&&z.value){t.next=2;break}return t.abrupt("return");case 2:B();case 3:case"end":return t.stop()}}),t)})))})),Object(o.watch)((function(){return i.value.list}),(function(t,r){r.length!==t.length&&function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:e.realId;Object(o.nextTick)((function(){setTimeout((function(){u.e.busEmit("market-recommend-height-update".concat(t),{index:t})}),500)}))}(),W(),e.isCurrent&&Object(o.nextTick)((function(){U=new d.default(".list-item".concat(i.value.list.length-1),{once:!0,callback:function(e){if(e){u.e.report("yy.choose.recommend_item_brow",{recommend_id:i.value.type});var t=u.e.getStorage(J)||[];Array.isArray(t)&&!t.includes(i.value.index)&&(t.push(i.value.index),u.e.setStorage(J,t))}},intersection:{threshold:.5}},{context:n})}))})),Object(o.watch)((function(){return e.scodeList}),(function(t){e.isCurrent&&[I.value.list,A.value.list].forEach((function(e){e&&e.length&&e.forEach((function(e){e.add=t.includes(e.symbol)}))}))}),{immediate:!0}),Object(o.onBeforeUnmount)((function(){var e,t;U&&(null===(t=null===(e=null==U?void 0:U.observer)||void 0===e?void 0:e.disconnect)||void 0===t||t.call(e)),u.e.busOff(Q,y)})),{isMpWzq:L,show:z,allHsData:A,fundData:I,curData:i,handleChange:a,handleAdd:function(e){return H(this,void 0,void 0,c.a.mark((function t(){var n,r;return c.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u.e.report("yy.choose.recommend_add_click",{recommend_id:i.value.type}),!(n=(e||{}).symbol)){t.next=12;break}return t.next=5,q([n]);case 5:if(!+t.sent.code){t.next=10;break}return u.e.toast("添加失败，请稍后重试~","none"),t.abrupt("return");case 10:u.e.toast("已添加自选"),u.e.busEmit("market-choose-list-refresh");case 12:r=u.e.getStorage(J)||[],Array.isArray(r)&&r.includes(i.value.index)&&u.e.setStorage(J,r.filter((function(e){return e!==i.value.index})));case 14:case"end":return t.stop()}}),t)})))},handleAll:function(){var t,n;return H(this,void 0,void 0,c.a.mark((function r(){var o;return c.a.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(u.e.report("yy.choose.recommend_all_add_click",{recommend_id:i.value.type}),null===(n=null===(t=i.value)||void 0===t?void 0:t.list)||void 0===n||!n.length){r.next=19;break}if(o=[],i.value.list.forEach((function(e){var t=e.add,n=e.symbol;!t&&o.push(n)})),!o.length){r.next=18;break}return r.next=7,q(o);case 7:if(!+r.sent.code){r.next=12;break}return u.e.toast("添加失败，请稍后重试~","none"),r.abrupt("return");case 12:u.e.toast("已添加自选"),u.e.busEmit("market-choose-list-refresh"),e.realId===p.FUND?(N.splice(R,1),R-=1,N.length?a(!1):I.value.list=[]):(F.splice(P,1),P-=1,F.length?a(!1):A.value.list=[]),w(i.value.index,1),r.next=19;break;case 18:u.e.toast("已全部添加啦~","none");case 19:case"end":return r.stop()}}),r)})))},handleDetail:function(e){var t=e.symbol,n=l.g.splitSymbol(t),r=n.market,i=n.scode;s.a.routeTo({name:"stockdetail",query:{scode:i,market:r}})}}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/st-choose-recommend/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/st-wave-redbag/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-wave-redbag/common/vendor"],{6754:function(t,n,e){var r=e("a34a"),o=e.n(r),i=e("9051");function u(t){return(u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function c(t,n){for(var e=0;e<n.length;e++){var r=n[e];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,a(r.key),r)}}function a(t){var n=function(t,n){if("object"!==u(t)||null===t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var r=e.call(t,n||"default");if("object"!==u(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===n?String:Number)(t)}(t,"string");return"symbol"===u(n)?n:String(n)}var f=function(t,n,e,r){return new(e||(e=Promise))((function(o,i){function u(t){try{a(r.next(t))}catch(t){i(t)}}function c(t){try{a(r.throw(t))}catch(t){i(t)}}function a(t){t.done?o(t.value):function(t){return t instanceof e?t:new e((function(n){n(t)}))}(t.value).then(u,c)}a((r=r.apply(t,n||[])).next())}))},l=function(){function t(){!function(t,n){if(!(t instanceof n))throw new TypeError("Cannot call a class as a function")}(this,t)}return function(t,n,e){n&&c(t.prototype,n),e&&c(t,e),Object.defineProperty(t,"prototype",{writable:!1})}(t,[{key:"changeQouteBodong",value:function(){return f(this,void 0,void 0,o.a.mark((function t(){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",i.e.request("activity.fcgi","GET",{activity:"quote_change",action:"subscribe_viewgen",subscribe:"off"}).then((function(t){return t.data})).catch());case 1:case"end":return t.stop()}}),t)})))}}]),t}();n.a=new l},"7f18":function(t,n,e){e.d(n,"c",(function(){return f})),e.d(n,"b",(function(){return l})),e.d(n,"a",(function(){return b})),e.d(n,"f",(function(){return s})),e.d(n,"e",(function(){return y})),e.d(n,"d",(function(){return m}));var r=e("5a0c"),o=e.n(r),i=e("9051");function u(t){return(u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function c(t,n,e){return(n=function(t){var n=function(t,n){if("object"!==u(t)||null===t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var r=e.call(t,n||"default");if("object"!==u(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===n?String:Number)(t)}(t,"string");return"symbol"===u(n)?n:String(n)}(n))in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}var a=[["1","000001"],["0","399001"],["0","399006"],["0","399005"],["1","000300"],["0","399905"],["2","HSI"],["2","HSCEI"],["2","HSCCI"],["2","HSTECH"],["2","CES300"],["2","CES100"],["3","DJI"],["3","INX"],["3","IXIC"],["3","NDX"]],f=function(t){return o()().format("YYYYMMDD")===t.slice(0,8)},l=function(t,n){return void 0===n?/^ZS/.test(t)||"INDEX"===t:a.map((function(t){return t.join("")})).includes("".concat(n).concat(t))},b=function(t,n){var e=i.e.getSession("bodong/awardStock");if(e&&e.length){var r=e.findIndex((function(e){return+e.market==+n&&t===e.code}));if(r>=0)return e[r]}return null},s=function(t,n){l(t,n)?y("hq"):y("choose-stock")},y=function(t){var n=o()().format("YYYYMMDD"),e=i.e.getStorage("bodong_redbag_clicked");e&&e[n]?e[n][t]=1:e=c({},n,c({},t,1)),i.e.setStorage("bodong_redbag_clicked",e),i.e.store.yyRedpacketClicked=e},m=function(t,n){return!(+t.market!=+n.type&&+t.market!=+n.m||t.code!==n.scode&&t.code!==n.c)}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/st-wave-redbag/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/asyncCom/stock-base-marquee/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/common/vendor"],{"199f":function(e,t,a){a.d(t,"b",(function(){return n})),a.d(t,"a",(function(){return u}));var n,i,o=a("56ef"),r=a("5a0c"),d=a.n(r);(i=n||(n={}))[i.normal=0]="normal",i[i.holiday=1]="holiday",i[i.rest=2]="rest",i[i.open=3]="open",i[i.half=4]="half";var s={hs:3,hk:2,us:1};function u(){function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=[];return(e||[]).forEach((function(e){Array.isArray(e.show_market)&&e.show_market.length>0&&e.show_market.indexOf(t.substr(0,2))<0||Array.isArray(e.notshow_scodes)&&e.notshow_scodes.length>0&&e.notshow_scodes.indexOf(t)>-1||Array.isArray(e.show_scodes)&&e.show_scodes.length>0&&e.show_scodes.find((function(e){return e.includes(t.substr(0,2))}))&&e.show_scodes.indexOf(t)<0||a.push(e)})),a}function t(e,t){return e.date()===d.a.unix(t).date()&&e.month()===d.a.unix(t).month()}function a(e,a){return t(e,a.holiday_time)?n.holiday:t(e,a.open_time)?n.open:n.normal}function i(e,t){e.tipsType===n.holiday&&(e.holidayName=t.holiday_name)}function r(e,n){var o=[];return e.forEach((function(r,s){var u;if(d.a.unix(r.begin_time),d.a.unix(r.end_time),0===s){u=d.a.unix(r.begin_time).subtract(1,"day");for(var l=+n.open_time>+n.holiday_time?+n.holiday_time:+n.open_time;6!==u.day()||l&&(u.unix()>l||t(u,l));){var h={date:u.date(),day:u.day(),tipsType:a(u,n)};i(h,n),o.unshift(h),u=u.subtract(1,"day")}}else for(u=d.a.unix(e[s-1].end_time).add(1,"day");u.date()!==d.a.unix(r.begin_time).date()||u.month()!==d.a.unix(r.begin_time).month();){var c={date:u.date(),day:u.day(),tipsType:a(u,n)};i(c,n),o.push(c),u=u.add(1,"day")}u=d.a.unix(r.begin_time);for(var m=d.a.unix(r.end_time).add(1,"day");u.date()!==m.date()||u.month()!==m.month();){var f={date:u.date(),day:u.day(),tipsType:a(u,n),isRest:!0,isHalf:!(!t(u,r.begin_time)||!r.halfday)};i(f,n),o.push(f),u=u.add(1,"day")}if(s===e.length-1){u=m;for(var _=+n.open_time>+n.holiday_time?+n.open_time:+n.holiday_time;0!==u.day()||_&&(u.unix()<_||t(u,_));){var y={date:u.date(),day:u.day(),tipsType:a(u,n)};i(y,n),o.push(y),u=u.add(1,"day")}}})),function(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:7,a=[],n=0;n<e.length;n+=t){var i=e.slice(n,n+t);a.push(i)}return a}(o,7)}return{formatNoticeList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!(t.length<=0)){var n=JSON.parse(JSON.stringify(t)),i=t[0].ad_type;return i===o.a.stockdetail&&(n=e(n,a)),n.forEach((function(e){e.text||(e.noDetail=!0),e.bulletinText=e.name.replace(/;$/,""),e.bulletinText&&e.bulletinText.length>22&&(e.bulletinText="".concat(e.bulletinText.substr(0,22),"...")),e.rest_notice_detail&&e.rest_notice_detail.sort((function(e,t){return(s[t.notice_market]||0)-(s[e.notice_market]||0)})).forEach((function(e){e.restCalendarData=r(e.rest_period,e)}))})),n}}}}},"56ef":function(e,t,a){a.d(t,"a",(function(){return n}));var n={stockdetail:"horse_lamp_stock",indexdetail:"horse_lamp_stock",detailPlate:"horse_lamp_stock",ChooseIndex:"horse_lamp_comm"}},cc3b:function(e,t,a){}}]);
},{isPage:false,isComponent:false,currentFile:'pages/asyncCom/stock-base-marquee/common/vendor.js'});$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'item-wrap']],[[2,'?:'],[[6],[[7],[3,'stock']],[3,'star']],[1,'star'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'stock']],[3,'lastStar']],[1,'last-star'],[1,'']]],[[2,'?:'],[[7],[3,'isLongPress']],[1,'long-press'],[1,'']]],[[2,'+'],[1,'abt-'],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']]]]])
Z([3,'press'])
Z([[6],[[7],[3,'stock']],[3,'animateClass']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'stock']],[3,'delay']],[1,1]],[[2,'||'],[[2,'>'],[[6],[[7],[3,'stock']],[3,'HK_INDEX']],[1,20]],[[2,'==='],[[6],[[7],[3,'stock']],[3,'HK_INDEX']],[1,undefined]]]])
Z([[2,'==='],[[6],[[7],[3,'stock']],[3,'usable']],[1,'1']])
Z([[6],[[7],[3,'$root']],[3,'m2']])
Z([3,'__l'])
Z([[6],[[7],[3,'$root']],[3,'m3']])
Z([[6],[[7],[3,'stock']],[3,'chooseSymbol']])
Z([3,'item-chart-wrapper column'])
Z([[2,'!=='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Concise']])
Z([[2,'!=='],[[6],[[7],[3,'abtInfo']],[3,'UIVersion']],[1,'Online']])
Z([[7],[3,'tabId']])
Z([[6],[[7],[3,'$root']],[3,'m4']])
Z([3,'7f191033-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./pages/asyncCom/components/StockItemCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=_mz(z,'view',['class',0,'hoverClass',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'stock-item-chart',['bind:__l',6,'cellStyle',1,'chooseSymbol',2,'class',3,'fillChart',4,'miniSize',5,'tabId',6,'tradeRiseInfo',7,'vueId',8],[],e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
}
else{fE.wxVkey=2
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/components/StockItemCell.wxml'] = [$gwx1_XC_0, './pages/asyncCom/components/StockItemCell.wxml'];else __wxAppCode__['pages/asyncCom/components/StockItemCell.wxml'] = $gwx1_XC_0( './pages/asyncCom/components/StockItemCell.wxml' );
	;__wxRoute = "pages/asyncCom/components/StockItemCell";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/components/StockItemCell.js";define("pages/asyncCom/components/StockItemCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/components/StockItemCell"],{"4cdf":function(t,e,o){var n=o("5071");o.n(n).a},5071:function(t,e,o){},"5bd4a":function(t,e,o){o.r(e);var n,r,c=o("1aa6"),s=o("55f8"),i=o("6071"),a=o("3937"),l=o("be92"),u=o("43b4");function p(t){return(p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function b(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function m(t,e,o){return(e=function(t){var e=function(t,e){if("object"!==p(t)||null===t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e||"default");if("object"!==p(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===p(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}var f={price:"zjcj",rise_per:"zdf",rise:"zde",zsz:"zsz"},g=(null===(n=getApp().globalData.detect)||void 0===n||null===(r=n.env)||void 0===r?void 0:r.IS_PCWEIXIN)||!1,k={props:["isLongPress","stock","skin","switchableColumn","tabId"],components:{StockItemChart:function(){Promise.all([o.e("common/vendor"),o.e("pages/portfolioSbg/components/StockItemChart")]).then(function(){return resolve(o("0360"))}.bind(null,o)).catch(o.oe)}},computed:function(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?b(Object(o),!0).forEach((function(e){m(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):b(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}({},Object(l.e)(u.a,["abtInfo"])),data:function(){return{isPc:g}},methods:{trimScode:c.A,bgAnimaLeave:function(t){this.$set(t,"animateClass","")},topBgAnimaLeave:function(t){this.$set(t,"topFlag","")},isShowChart:function(t){var e=this.getRiseDropVal(t);return"待上市"!==e&&"退市"!==e&&"待发行"!==e},getPriceVal:function(t){return Object(s.a)(t.price||t.zjcj,",")},getRiseDropVal:function(t){var e=Object(i.a)(t.susp_flag,c.o)?t.susp_flag:t.status;return Object(a.m)(e)?Object(a.g)(e):Object(a.f)(this.switchableColumn,t[this.switchableColumn]||t[f[this.switchableColumn]])},getRiseDropStyle:function(t){if(Object(i.a)(t.susp_flag,c.o)||Object(a.m)(t.status))return"bg-peace";var e=a.c[3],o=parseFloat(e&&this.switchableColumn===e?t.jnzdf:t.rise||t.zde),n="peace";return o>0&&(n="rise"),o<0&&(n="drop"),"bg-".concat(n)},switchMode:function(){this.$emit("switch-mode")},transMarketIcon:function(t,e,o){if(void 0!==t){var n=Object(c.q)(t);if(!n)try{+t>600?n="us":+t>300&&(n="hk"),("uk"===t||"cnjj"===t||"cwjj"===t||"jj"===t||"nq"===t||"zhai"===t)&&(n=t),"ft"===t&&(n="hqzhi")}catch(t){return}return Object(c.v)(e)?n="ke":Object(c.s)(e)&&(n="chuang"),"sh"===n&&o&&/^68/.test(o)&&(n="ke"),"sz"===n&&o&&/^30/.test(o)&&(n="chuang"),"https://wzq.tenpay.com/resources/mp-files/portfolio/icon/".concat(n,".svg")}}}},h=(o("4cdf"),o("2877")),y=Object(h.a)(k,(function(){var t=this,e=(t.$createElement,t._self._c,t.transMarketIcon(t.stock.type||t.stock.market,t.stock.stock_type,t.stock.scode)),o=t.trimScode(t.stock.scode||t.stock.code),n="1"===t.stock.usable?t.isShowChart(t.stock):null,r="1"===t.stock.usable&&n?t.getRiseDropStyle(t.stock):null,c="1"===t.stock.usable&&n?t.getRiseDropVal(t.stock):null,s="1"===t.stock.usable&&"Online"===t.abtInfo.UIVersion?t.getPriceVal(t.stock):null,i="1"===t.stock.usable&&"Online"===t.abtInfo.UIVersion?t.getRiseDropStyle(t.stock):null,a="1"===t.stock.usable&&"Online"===t.abtInfo.UIVersion?t.getRiseDropVal(t.stock):null,l="1"===t.stock.usable&&"Online"!==t.abtInfo.UIVersion?t.getPriceVal(t.stock):null,u="1"===t.stock.usable&&"Online"!==t.abtInfo.UIVersion?t.getRiseDropStyle(t.stock):null,p="1"===t.stock.usable&&"Online"!==t.abtInfo.UIVersion?t.getRiseDropVal(t.stock):null,b="1"===t.stock.usable&&"Online"!==t.abtInfo.UIVersion?t.getRiseDropVal(t.stock):null;t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.switchMode(e)},t.e1=function(e){return e.stopPropagation(),t.switchMode(e)}),t.$mp.data=Object.assign({},{$root:{m0:e,m1:o,m2:n,m3:r,m4:c,m5:s,m6:i,m7:a,m8:l,m9:u,m10:p,m11:b}})}),[],!1,null,null,null);e.default=y.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/asyncCom/components/StockItemCell-create-component",{"pages/asyncCom/components/StockItemCell-create-component":function(t,e,o){o("543d").createComponent(o("5bd4a"))}},[["pages/asyncCom/components/StockItemCell-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/components/StockItemCell.js'});require("pages/asyncCom/components/StockItemCell.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./pages/asyncCom/components/followGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/components/followGuide.wxml'] = [$gwx1_XC_1, './pages/asyncCom/components/followGuide.wxml'];else __wxAppCode__['pages/asyncCom/components/followGuide.wxml'] = $gwx1_XC_1( './pages/asyncCom/components/followGuide.wxml' );
	;__wxRoute = "pages/asyncCom/components/followGuide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/components/followGuide.js";define("pages/asyncCom/components/followGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/components/followGuide"],{"09f5":function(o,t,e){e.r(t);var n=e("b7e2"),a={props:{show:{type:Boolean,default:!1},stat:{type:String,default:""}},watch:{show:function(o){o&&this.report("show")}},methods:{report:function(o){n.a.reportMTAData({eventName:"act.follow_guide.".concat(o),fchannel_id_fm_i:this.stat})},cancel:function(){this.report("cancel"),this.$emit("close")},goFollow:function(){this.report("confirm"),this.$emit("close"),wx.navigateTo({url:"/pages/additional/webview/index?url=".concat(encodeURIComponent("".concat("https://zqact05.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=").concat(this.stat)))})}}},c=(e("945d"),e("2877")),s=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=s.exports},"945d":function(o,t,e){var n=e("95ad");e.n(n).a},"95ad":function(o,t,e){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/asyncCom/components/followGuide-create-component",{"pages/asyncCom/components/followGuide-create-component":function(o,t,e){e("543d").createComponent(e("09f5"))}},[["pages/asyncCom/components/followGuide-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/components/followGuide.js'});require("pages/asyncCom/components/followGuide.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[7],[3,'applyTabConfig']])
Z([3,'__l'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'navbar-wrapper']],[1,'vue-ref']],[[7],[3,'navbarVersion']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickTab']],[[4],[[5],[[4],[[5],[1,'navigate']]]]]]]]])
Z([3,'navbar'])
Z([[7],[3,'defaultTab']])
Z([[7],[3,'hasAccount']])
Z([1,true])
Z([[7],[3,'navbarVersion']])
Z([[7],[3,'redPointShowArr']])
Z([[7],[3,'skin']])
Z([[7],[3,'skinTabConfig']])
Z([[7],[3,'tabList']])
Z([3,'2605e94b-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./pages/asyncCom/components/navBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'navbar',['applyTabConfig',1,'bind:__l',1,'bind:clickTab',2,'class',3,'data-event-opts',4,'data-ref',5,'defaultActiveTab',6,'hasAccount',7,'mpStyle',8,'navbarVersion',9,'redPointShowArr',10,'skin',11,'skinTabConfig',12,'tabList',13,'vueId',14],[],e,s,gg)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/components/navBar/index.wxml'] = [$gwx1_XC_2, './pages/asyncCom/components/navBar/index.wxml'];else __wxAppCode__['pages/asyncCom/components/navBar/index.wxml'] = $gwx1_XC_2( './pages/asyncCom/components/navBar/index.wxml' );
	;__wxRoute = "pages/asyncCom/components/navBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/components/navBar/index.js";define("pages/asyncCom/components/navBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/components/navBar/index"],{6671:function(t,e,a){a.r(e);var n=a("a34a"),i=a.n(n),s=a("398f"),c=a("556d"),o=a("653b"),d=a("b7e2"),r=a("e4b0");function g(t,e,a,n,i,s,c){try{var o=t[s](c),d=o.value}catch(t){return void a(t)}o.done?e(d):Promise.resolve(d).then(n,i)}var p=Object(o.default)(),b=[{name:"发现",id:"discover",iconLink:"https://st.gtimg.com/design/a2cf6ddbce2027a993af69f6e88c3aaa.png",activeIconLink:"https://st.gtimg.com/design/d113709cdabc8bd94a588c72e9b775f7.png",pos:1},{name:"自选",id:"choose",iconLink:"https://st.gtimg.com/design/37157b6edeeb88e7ac4a04d2661d33ec.png",activeIconLink:"https://st.gtimg.com/design/b312bd57dbc3afaa2f62149f8eae2022.png",pos:2},{name:"行情",id:"market",iconLink:"https://st.gtimg.com/design/55dc880e79a5f28deb9e5187e5c05133.png",activeIconLink:"https://st.gtimg.com/design/52f83b602db36fcb93ef15fae078016a.png",pos:3},{name:"交易",id:"asset",iconLink:"https://st.gtimg.com/design/d3dbb0b4383d4d6968b0a0b3c470d00b.png",activeIconLink:"https://st.gtimg.com/design/e4e08dbed5abede828e15c39f5ab51b9.png",pos:4}],f={black:[{id:"choose",iconLink:"https://st.gtimg.com/design/88ec6204c2d81df2962a4f6f9f4ba718.png"},{id:"information",iconLink:"https://st.gtimg.com/design/48b4bdf2d20b6677adc4b30dc0e7d809.png"},{id:"market",iconLink:"https://st.gtimg.com/design/841e9881794eee2e5957c62b7e3e5f29.png"},{id:"strategy",iconLink:"https://st.gtimg.com/design/48ccf9cd6d9227a7497c4247fafbc728.png"},{id:"asset",iconLink:"https://st.gtimg.com/design/d41f4a780aa9483798140b571d2ffcc9.png"},{id:"apply",iconLink:"https://st.gtimg.com/design/416a4c7057eca3729fdaba1b72336a3f.png"},{id:"account",iconLink:"https://st.gtimg.com/design/c52dc31078961084a98ccce4b15dec4b.png"},{id:"discover",iconLink:"https://st.gtimg.com/design/a2cf6ddbce2027a993af69f6e88c3aaa.png"}],white:[{id:"choose",iconLink:"https://st.gtimg.com/design/37157b6edeeb88e7ac4a04d2661d33ec.png"},{id:"information",iconLink:"https://st.gtimg.com/design/1de4ff04e4b7f4b266fc9983b367175d.png"},{id:"market",iconLink:"https://st.gtimg.com/design/55dc880e79a5f28deb9e5187e5c05133.png"},{id:"strategy",iconLink:"https://st.gtimg.com/design/2f4c4a7315c0cea290db7fbe5e3b6cd3.png"},{id:"asset",iconLink:"https://st.gtimg.com/design/d3dbb0b4383d4d6968b0a0b3c470d00b.png"},{id:"apply",iconLink:"https://st.gtimg.com/design/ad14bc6728b976ea59fe1b6907a5cd3e.png"},{id:"account",iconLink:"https://st.gtimg.com/design/ce5b80937ec238b888b22ec869d6f5fa.png"},{id:"discover",iconLink:"https://st.gtimg.com/design/a2cf6ddbce2027a993af69f6e88c3aaa.png"}]},u={name:"CustomNavBar",components:{Navbar:function(){Promise.all([a.e("common/vendor"),a.e("/pages/asyncCom/st-components/mp/Navbar/index")]).then(function(){return resolve(a("234e"))}.bind(null,a)).catch(a.oe)}},mixins:[r.a],data:function(){return{skin:wx.getStorageSync("user/skin")||"white",defaultTab:"",redPointShowArr:[],tabRoutes:c.e,isShowExtenalNavBar:!1,isFirstPage:!1,navbarVersion:"v1",navbarHideByEvent:!1,tabList:b,applyTabConfig:{name:"开户",id:"apply",iconLink:"https://st.gtimg.com/design/ad14bc6728b976ea59fe1b6907a5cd3e.png",activeIconLink:"https://st.gtimg.com/design/18f877a874ac2b634c71ef9192a5163f.png",pos:4},skinTabConfig:f}},computed:{show:function(){return this.isShowExtenalNavBar&&!this.navbarHideByEvent},hasAccount:function(){return Object(o.default)().hasBind.value}},watch:{show:{handler:function(){var t=this;getApp().globalData.setSkin((function(e){t.skin=e||"white"}))},immediate:!0},isFirstPage:function(){this.setShow()},isShowExtenalNavBar:function(){this.setShow()},navbarHideByEvent:function(){this.setShow()}},mounted:function(){var t=this;try{wx.onAppRoute((function(){t.getDefaultTab()})),this.getDefaultTab(),this.judgeShowExternalNav(),getApp().globalData.Event.on("base.navbar.hide",this,(function(e){t.navbarHideByEvent=!!e}))}catch(t){}},beforeDestroy:function(){getApp().globalData.Event.remove("base.navbar.hide",this)},methods:{setShow:function(){var t=(this.isFirstPage||this.isShowExtenalNavBar)&&!this.navbarHideByEvent;getApp().globalData.ShowCustomNavbar=t,getApp().globalData.Event.emit("ShowCustomNavbar",t)},updateExternalTab:function(){var t=this;this.$nextTick((function(){var e=t.$refs.navbar;if(e&&e.navs){var a=e.navs.find((function(e){return e.id===t.defaultTab}));if(a&&!a.name.includes("去")){var n={name:"去".concat(a.name,"首页"),iconLink:"https://st.gtimg.com/design/".concat("white"===t.skin?"63d3b6531bf8a3d9c23c4ed492c82574":"f317c2ce4b6830a54c953744c4fcba5a",".png"),activeIconLink:"https://st.gtimg.com/design/b181fe2f60606a29314555e1e6ac3b5f.png",id:a.id,pos:a.pos};e.updateTab(t.defaultTab,n)}}}))},recoverTab:function(){var t=this.$refs.navbar;if(t&&t.navs){var e=t.navs.find((function(t){return t.name.includes("去")}));if(e){var a=b.find((function(t){return t.id===e.id}));t.updateTab(e.id,a)}}},judgeShowExternalNav:function(){var t,e,a=this.getRouteInfo(),n=a.path,i=a.query.__push_flag__,s=!(/^\/(pages\/quote\/quote)/.test(n)||/^\/(pages\/stockBasket\/detail)/.test(n)||/^\/(pages\/newsCon\/newsDetail\/main)/.test(n)||/^\/(pages\/act\/investcalendar\/detail)/.test(n)),c=null===(t=__wxConfig)||void 0===t||null===(e=t.tabBar)||void 0===e?void 0:e.custom;this.isShowExtenalNavBar=c?1==+i&&s:1==+i&&s&&!this.isFirstPage,this.isShowExtenalNavBar&&!this.isFirstPage&&(this.updateExternalTab(),d.a.reportMTAData({eventName:"base.navbar.".concat(this.defaultTab,"_external_show")}))},getDefaultTab:function(){var t=this.getRouteInfo(),e=t.path,a=t.pageName;if(this.defaultTab=c.c[e]||"","/pages/index/trade"===e&&(this.defaultTab=this.hasAccount?"asset":"apply"),this.isFirstPage=""!==this.defaultTab,!this.defaultTab){var n=[{id:"choose",childPaths:["choose","hq","additional"]},{id:"trade",childPaths:["trade"]},{id:"account",childPaths:["account"]}].find((function(t){return t.childPaths.includes(a)}));this.defaultTab=(null==n?void 0:n.id)||""}},getRouteInfo:function(){var t,e=getCurrentPages(),a=e[e.length-1]||{},n=(null==a||null===(t=a.$page)||void 0===t?void 0:t.fullPath)||"",i=Object(s.queryParse)(n.replace(/^[^\?]+/,"")),c=(a.route||"").replace(/^pages\//,"").split("/").shift();return{path:n?n.split("?")[0]:"",query:i,pageName:c}},navigate:function(t){var e,a=this;return(e=i.a.mark((function e(){var n,s,c,o,r,g;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,c=a.tabRoutes[t],a.getRouteInfo().path!==c){e.next=5;break}return e.abrupt("return");case 5:d.a.reportMTAData({eventName:"base.navbar.".concat(t,"_").concat(a.isShowExtenalNavBar?"external_":"","click")}),o=(null===(n=getApp().globalData.detect)||void 0===n||null===(s=n.env)||void 0===s?void 0:s.IS_PCWEIXIN)||!1,wx.switchTab({url:c}),a.recoverTab(),["asset","apply"].includes(t)&&!o&&(r={name:"AssetIndex",query:{stat_data:"IhY00p000k001"}},p.navigateToTrade(r)),e.next=17;break;case 12:e.prev=12,e.t0=e.catch(0),g="ERR_MAINTAIN"===e.t0.retcode?e.t0.retmsg:"系统繁忙 请稍后再试",setTimeout((function(){wx.showToast({title:g,icon:"none",duration:3e3})}),500);case 17:case"end":return e.stop()}}),e,null,[[0,12]])})),function(){var t=this,a=arguments;return new Promise((function(n,i){var s=e.apply(t,a);function c(t){g(s,n,i,c,o,"next",t)}function o(t){g(s,n,i,c,o,"throw",t)}c(void 0)}))})()}}},h=(a("f8c5"),a("2877")),m=Object(h.a)(u,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=m.exports},f011:function(t,e,a){},f8c5:function(t,e,a){var n=a("f011");a.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/asyncCom/components/navBar/index-create-component",{"pages/asyncCom/components/navBar/index-create-component":function(t,e,a){a("543d").createComponent(a("6671"))}},[["pages/asyncCom/components/navBar/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/components/navBar/index.js'});require("pages/asyncCom/components/navBar/index.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[1,'site-popup']],[1,'data-v-01bdb3ea']],[[2,'?:'],[[7],[3,'popVisible']],[1,'show'],[1,'']]]])
Z([3,'__l'])
Z([3,'data-v-01bdb3ea'])
Z([3,'731ff041-1'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'notConfirmList']])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'item']],[3,'title']]],[[6],[[7],[3,'item']],[3,'url']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./pages/asyncCom/components/privpopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
var bO=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(eN,bO)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,8,fS,oR,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,6,xQ,e,s,gg,oP,'item','index','index')
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/components/privpopup.wxml'] = [$gwx1_XC_3, './pages/asyncCom/components/privpopup.wxml'];else __wxAppCode__['pages/asyncCom/components/privpopup.wxml'] = $gwx1_XC_3( './pages/asyncCom/components/privpopup.wxml' );
	;__wxRoute = "pages/asyncCom/components/privpopup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/components/privpopup.js";define("pages/asyncCom/components/privpopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/components/privpopup"],{8202:function(e,t,n){var a=n("a34a"),o=n.n(a),r=n("b431");function i(e,t,n,a,o,r,i){try{var c=e[r](i),s=c.value}catch(e){return void n(e)}c.done?t(s):Promise.resolve(s).then(a,o)}getApp().globalData;var c={props:{visible:{type:Boolean},type:{type:Number,value:1},notConfirmList:{type:Array}},data:function(){return{popVisible:!1}},onReady:function(){this.popVisible=this.visible},methods:{onCancel:function(){this.nextPopupState&&wx.setStorageSync("180823mpflow",this.nextPopupState),this.popVisible=!1},onConfirm:function(){var e,t=this;return(e=o.a.mark((function e(){var n,a,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.notConfirmList.map((function(e){return e.id})),e.prev=2,e.next=5,r.a.updateUserArgreementStatus({action:"agree",agreement_ids:n});case 5:e.next=10;break;case 7:e.prev=7,e.t0=e.catch(2);case 10:t.popVisible=!1;try{a=(new Date).getTime(),(i=wx.getStorageSync("PROTOCOL/USERAGREEMENTLIST")).val="",wx.setStorageSync("PROTOCOL/USERAGREEMENTLIST",{val:i.val,time:a})}catch(e){}case 12:case"end":return e.stop()}}),e,null,[[2,7]])})),function(){var t=this,n=arguments;return new Promise((function(a,o){var r=e.apply(t,n);function c(e){i(r,a,o,c,s,"next",e)}function s(e){i(r,a,o,c,s,"throw",e)}c(void 0)}))})()},clickProtocol:function(e){var t,n,a=e.currentTarget.dataset.from,o=getCurrentPages(),r=o[o.length-1].route;if(this.frompage=r,"about"!==a)return t=e.currentTarget.dataset.url,n="/pages/additional/webview/index?url=".concat(encodeURIComponent(t)),wx.navigateTo({url:n}),!1;t=e.target.dataset.url,n="/pages/additional/webview/index?url=".concat(encodeURIComponent(t))}}},s=(n("cc8b"),n("2877")),u=Object(s.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"01bdb3ea",null);t.a=u.exports},"95e4":function(e,t,n){},a1dd:function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("8202").a)}.call(this,n("543d").createPage)},cc8b:function(e,t,n){var a=n("95e4");n.n(a).a}},[["a1dd","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/asyncCom/components/privpopup.js'});require("pages/asyncCom/components/privpopup.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./pages/asyncCom/components/subscribeGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/components/subscribeGuide.wxml'] = [$gwx1_XC_4, './pages/asyncCom/components/subscribeGuide.wxml'];else __wxAppCode__['pages/asyncCom/components/subscribeGuide.wxml'] = $gwx1_XC_4( './pages/asyncCom/components/subscribeGuide.wxml' );
	;__wxRoute = "pages/asyncCom/components/subscribeGuide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/components/subscribeGuide.js";define("pages/asyncCom/components/subscribeGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/asyncCom/components/subscribeGuide"],{"3b65":function(e,t,n){n.r(t);var o=n("b7e2"),s={props:{show:{type:Boolean,default:!1},title:{type:String,default:"开启涨幅变动通知"},gifImg:{type:String,default:"https://st.gtimg.com/design/712c9e60aacfff057b358796de8326ff.gif"}},watch:{show:function(e){e&&this.report("show")}},methods:{report:function(e){o.a.reportMTAData({eventName:"act.subscribe_guide.".concat(e)})},close:function(){this.$emit("close")},goSetting:function(){var e=this;this.$emit("close"),wx.openSetting({success:function(){e.$emit("setting")}})}}},c=(n("9ea7"),n("2877")),a=Object(c.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=a.exports},7812:function(e,t,n){},"9ea7":function(e,t,n){var o=n("7812");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/asyncCom/components/subscribeGuide-create-component",{"pages/asyncCom/components/subscribeGuide-create-component":function(e,t,n){n("543d").createComponent(n("3b65"))}},[["pages/asyncCom/components/subscribeGuide-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/components/subscribeGuide.js'});require("pages/asyncCom/components/subscribeGuide.js");$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bubble _div'])
Z([[6],[[7],[3,'$root']],[3,'s1']])
Z([[7],[3,'text']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'premote']],[[6],[[7],[3,'premote']],[3,'bubbleConfig']]],[[6],[[6],[[7],[3,'premote']],[3,'bubbleConfig']],[3,'can_close']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var aZ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e2=_n('rich-text')
_rz(z,e2,'nodes',2,e,s,gg)
_(aZ,e2)
var t1=_v()
_(aZ,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.wxml'] = [$gwx1_XC_5, './pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.wxml'] = $gwx1_XC_5( './pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.js";define("pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index"],{4839:function(t,e,o){(function(t){var n=o("a34a"),i=o.n(n);function r(t,e,o,n,i,r,l){try{var a=t[r](l),c=a.value}catch(t){return void o(t)}a.done?e(c):Promise.resolve(c).then(n,i)}function l(t){return function(){var e=this,o=arguments;return new Promise((function(n,i){var l=t.apply(e,o);function a(t){r(l,n,i,a,c,"next",t)}function c(t){r(l,n,i,a,c,"throw",t)}a(void 0)}))}}var a=getApp().globalData;e.a={inject:{hqBridge:{}},props:{premote:{type:Object,default:function(){return{}}}},data:function(){return{rect:{},arrowStyle:{},bubbleStyle:{},wrapperStyle:{opacity:0},showFlag:!0,showCount:0,advConfig:{},text:""}},watch:{premote:{immediate:!0,deep:!0,handler:function(t){var e=this;if(t&&t.bubbleConfig&&t.ad_list&&t.ad_list.length>0)if(this.advConfig=t.ad_list[0],this.hqBridge&&t.bubbleConfig.show_condition){var o=t.bubbleConfig.show_condition;this.hqBridge.busOn("mp-bubble-show-".concat(o),(function(t){e.showCount||e.calBubblePosition(null==t?void 0:t.main_text)}))}else this.calBubblePosition()}}},beforeDestroy:function(){var t,e,o=null===(t=this.premote)||void 0===t||null===(e=t.bubbleConfig)||void 0===e?void 0:e.show_condition;this.hqBridge.busOff("mp-bubble-show-".concat(o))},created:function(){},methods:{getText:function(){var t,e,o,n=null===(t=this.premote)||void 0===t||null===(e=t.bubbleConfig)||void 0===e?void 0:e.main_text;return n||(n=null===(o=this.premote.texts)||void 0===o?void 0:o.main_text),n},getWindowWidth:function(){var e;return t.getSystemInfo({success:function(t){e=t.windowWidth}}),e},closeBubble:function(){var t,e;this.showFlag=!1;var o=this.$parent.deliveryFormatStatName&&this.$parent.deliveryFormatStatName(this.premote,"close")||"";this.$parent.deliveryReportMta&&this.$parent.deliveryReportMta(this.$parent,this.premote,o),null!==(t=this.$parent)&&void 0!==t&&t.reportQianjiGo&&(null===(e=this.$parent)||void 0===e||e.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"close"))},getNodeWidth:function(t){return l(i.a.mark((function e(){var o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){t.boundingClientRect((function(t){e(t)})).exec()}));case 2:return o=e.sent,e.abrupt("return",o);case 4:case"end":return e.stop()}}),e)})))()},calBubblePosition:function(t){var e=this;try{var o,n,r=t||this.getText();this.text=r,(null===(o=this.premote)||void 0===o||null===(n=o.bubbleConfig)||void 0===n?void 0:n.textBreakline)&&(r>26?this.text="".concat(r.slice(0,13),"<br>").concat(r.slice(13,26),"<br>").concat(r.slice(26)):r>13&&(this.text="".concat(r.slice(0,13),"<br>").concat(r.slice(13)))),setTimeout(l(i.a.mark((function t(){var o,n,r,l,c,p,u,s,b,d,h,f,v,m,g,w,x,y,_,C,S,$,B,k,R,W,F,N,Q,j,q,E,O,P,L,M,T,z,A,G,J,I,U,D,Z,H,K,V,X,Y,tt,et,ot,nt,it,rt,lt;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.arrowStyle.top){t.next=45;break}if(L={},M={top:0},null===(o=e.premote)||void 0===o||null===(n=o.bubbleConfig)||void 0===n||!n.is_scroll_view){t.next=13;break}if(L=wx.createSelectorQuery().in(e.$parent).select(".scroll-wrapper")){t.next=7;break}return t.abrupt("return");case 7:return t.next=9,e.getNodeWidth(L);case 9:if(t.t0=t.sent,t.t0){t.next=12;break}t.t0=M;case 12:M=t.t0;case 13:if(T=null===(r=e.premote)||void 0===r||null===(l=r.bubbleConfig)||void 0===l?void 0:l.bubble_id){t.next=16;break}return t.abrupt("return");case 16:if(z=e.$parent,null!==(c=e.premote)&&void 0!==c&&null!==(p=c.bubbleConfig)&&void 0!==p&&p.is_ref&&null!==(u=e.premote)&&void 0!==u&&null!==(s=u.bubbleConfig)&&void 0!==s&&s.com_ref)try{z=e.$parent.$refs[null===(A=e.premote)||void 0===A||null===(G=A.bubbleConfig)||void 0===G?void 0:G.com_ref]}catch(t){z=null,a.mpReporter.reportEvent("MPWZQ-BUBBELALL-REF-ERROR",{ext1:t})}if(z){t.next=20;break}return t.abrupt("return");case 20:if(J=wx.createSelectorQuery().in(z).select(T)){t.next=23;break}return t.abrupt("return");case 23:return t.next=25,e.getNodeWidth(J);case 25:if(I=t.sent){t.next=28;break}return t.abrupt("return");case 28:return U=I.width,D=I.height,Z=I.top,H=I.left,K=e.getWindowWidth(),V=750/K,X=wx.createSelectorQuery().in(e).select(".bubble"),t.next=34,e.getNodeWidth(X);case 34:if(Y=t.sent){t.next=37;break}return t.abrupt("return");case 37:return tt=wx.createSelectorQuery().in(e).select(".arrow"),t.next=40,e.getNodeWidth(tt);case 40:if(et=t.sent){t.next=43;break}return t.abrupt("return");case 43:ot=null!==(b=e.premote)&&void 0!==b&&null!==(d=b.bubbleConfig)&&void 0!==d&&d.is_fixed?"fixed":"absolute","mid"===(null===(h=e.premote)||void 0===h||null===(f=h.bubbleConfig)||void 0===f?void 0:f.colum_pos)&&"top"===(null===(v=e.premote)||void 0===v||null===(m=v.bubbleConfig)||void 0===m?void 0:m.arrow_pos)?(e.arrowStyle={top:"".concat(Z-et.height-M.top-12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),position:ot,height:"".concat(14/V,"px")},nt=H-Y.width/2+U/2,e.bubbleStyle={top:"".concat(Z-et.height-Y.height-M.top-12/V,"px"),left:"".concat(nt-15>0?nt:15,"px"),position:ot}):"left"===(null===(g=e.premote)||void 0===g||null===(w=g.bubbleConfig)||void 0===w?void 0:w.colum_pos)&&"top"===(null===(x=e.premote)||void 0===x||null===(y=x.bubbleConfig)||void 0===y?void 0:y.arrow_pos)?(e.arrowStyle={top:"".concat(Z-et.height-M.top-12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),position:ot,height:"".concat(14/V,"px")},e.bubbleStyle={top:"".concat(Z-et.height-Y.height-M.top-12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),position:ot}):"right"===(null===(_=e.premote)||void 0===_||null===(C=_.bubbleConfig)||void 0===C?void 0:C.colum_pos)&&"top"===(null===(S=e.premote)||void 0===S||null===($=S.bubbleConfig)||void 0===$?void 0:$.arrow_pos)?(e.arrowStyle={top:"".concat(Z-et.height-M.top-12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),position:ot,height:"".concat(14/V,"px")},e.bubbleStyle={top:"".concat(Z-et.height-Y.height-M.top-12/V,"px"),right:"".concat(K-(H+U/2+et.width/2),"px"),position:ot}):"mid"===(null===(B=e.premote)||void 0===B||null===(k=B.bubbleConfig)||void 0===k?void 0:k.colum_pos)&&"bottom"===(null===(R=e.premote)||void 0===R||null===(W=R.bubbleConfig)||void 0===W?void 0:W.arrow_pos)?(e.arrowStyle={top:"".concat(Z+D-M.top+12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),transform:"rotate(180deg)",position:ot},e.bubbleStyle={top:"".concat(Z+D+et.height-M.top+12/V,"px"),left:"".concat(H-Y.width/2+U/2,"px"),position:ot}):"left"===(null===(F=e.premote)||void 0===F||null===(N=F.bubbleConfig)||void 0===N?void 0:N.colum_pos)&&"bottom"===(null===(Q=e.premote)||void 0===Q||null===(j=Q.bubbleConfig)||void 0===j?void 0:j.arrow_pos)?(e.arrowStyle={top:"".concat(Z+D-M.top+12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),transform:"rotate(180deg)",position:ot},e.bubbleStyle={top:"".concat(Z+D+et.height-M.top+12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),position:ot}):"right"===(null===(q=e.premote)||void 0===q||null===(E=q.bubbleConfig)||void 0===E?void 0:E.colum_pos)&&"bottom"===(null===(O=e.premote)||void 0===O||null===(P=O.bubbleConfig)||void 0===P?void 0:P.arrow_pos)&&(e.arrowStyle={top:"".concat(Z+D-M.top+12/V,"px"),left:"".concat(H-(et.width-U)/2,"px"),transform:"rotate(180deg)",position:ot},e.bubbleStyle={top:"".concat(Z+D+et.height-M.top+12/V,"px"),right:"".concat(K-(H+U/2+et.width/2),"px"),position:ot});case 45:e.wrapperStyle={opacity:1},e.showFlag=e.getText(),e.showFlag&&(e.showCount=1,lt=e.$parent.deliveryFormatStatName&&e.$parent.deliveryFormatStatName(e.premote,"brow")||"",e.$parent.deliveryReportMta&&e.$parent.deliveryReportMta(e.$parent,e.premote,lt),!(null===(it=e.$parent)||void 0===it)&&it.reportQianjiGo&&(null===(rt=e.$parent)||void 0===rt||rt.reportQianjiGo(e.$parent,e.advConfig.dp_ctx,"show")),setTimeout((function(){e.showFlag=!1}),3e3));case 48:case"end":return t.stop()}}),t)}))),1e3)}catch(t){a.mpReporter.reportEvent("MPWZQ-BUBBELALL-CALBUBBLEPOSITION-ERROR",{ext1:t})}}}}}).call(this,o("543d").default)},"56c6":function(t,e,o){var n=o("8fd0");o.n(n).a},"8fd0":function(t,e,o){},d2aa:function(t,e,o){o.r(e);var n=o("4839").a,i=(o("56c6"),o("2877")),r=Object(i.a)(n,(function(){var t=this,e=(t.$createElement,t._self._c,t.__get_style([t.wrapperStyle])),o=t.__get_style([t.bubbleStyle]),n=t.__get_style([t.arrowStyle]);t.$mp.data=Object.assign({},{$root:{s0:e,s1:o,s2:n}})}),[],!1,null,null,null);e.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index-create-component":function(t,e,o){o("543d").createComponent(o("d2aa"))}},[["/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.js'});require("pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index.js");$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-6769a695 vue-ref'])
Z([3,'deliveryglobalBottomBanner'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showAdv']],[[2,'!='],[[7],[3,'isAnimate']],[1,null]]],[[7],[3,'premoteNew']]])
Z([3,'__e'])
Z([3,'content _div data-v-6769a695'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickAdv']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[6],[[7],[3,'advStyleConfig']],[3,'bg_color']]],[1,';']])
Z([[6],[[7],[3,'advPicInfo']],[3,'icon_pic']])
Z([[6],[[7],[3,'advTextInfo']],[3,'button_text']])
Z([[2,'=='],[[6],[[7],[3,'advStyleConfig']],[3,'can_close']],[1,1]])
Z([[2,'!'],[[7],[3,'isMpEnv']]])
Z([3,'__l'])
Z([3,'data-v-6769a695'])
Z([[7],[3,'premote']])
Z([3,'293fdd2c-1'])
Z([[4],[[5],[1,'default']]])
Z(z[9])
Z([[7],[3,'isCurtainInteraction']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var o4=_mz(z,'view',['class',0,'data-ref',1],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,2,e,s,gg)){x5.wxVkey=1
var f7=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,7,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,8,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(f7,o0)
if(_oz(z,9,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(f7,cAB)
if(_oz(z,10,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'weixin-launch-weapp-com',['bind:__l',11,'class',1,'premote',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,16,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
_(cAB,oBB)
}
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
cAB.wxXCkey=3
_(x5,f7)
}
var o6=_v()
_(o4,o6)
if(_oz(z,17,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
x5.wxXCkey=3
o6.wxXCkey=1
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.wxml'] = [$gwx1_XC_6, './pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.wxml'] = $gwx1_XC_6( './pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index"],{"85a2":function(e,n,t){var o=t("8cee");t.n(o).a},"8cee":function(e,n,t){},a638:function(e,n,t){t.r(n);var o,i,r=t("a34a"),a=t.n(r),l=t("9d32"),s=t("182c"),d=t("9051");function u(e,n,t,o,i,r,a){try{var l=e[r](a),s=l.value}catch(e){return void t(e)}l.done?n(s):Promise.resolve(s).then(o,i)}var c=d.e.ENV===d.a.MP,v=["mpwzq","wzqlight"].includes("mpwzq"),p=!("miniprogram"!==(null===(o=window)||void 0===o?void 0:o.__wxjs_environment)&&!/miniProgram/.test(null===(i=navigator)||void 0===i?void 0:i.userAgent)),m="curtain",h="condition",f={props:["premote","hasBottomBar","isNewsPage"],components:{WxLaunchWeappCom:function(){Promise.all([t.e("/pages/asyncCom/st-act-premotes/common/vendor"),t.e("/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index")]).then(function(){return resolve(t("28a5"))}.bind(null,t)).catch(t.oe)}},data:function(){return{isLiteMode:v,isMpEnv:c,advConfig:null,advPicInfo:null,advTextInfo:null,advStyleConfig:{},showAdv:!1,premoteNew:null,withExternalNavbar:!1,withExternalNavbarZxReplay:!1,IS_MINA:p,uiType:"",isAnimate:null,showCurtain:!1,isCurtainImgReady:!1,isCurtainCloseByAnimate:!1,showCondition:null,showFlag:!0}},activated:function(){},mounted:function(){var e,n=this;return(e=a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:c||setTimeout((function(){var e,t,o;n.withExternalNavbar=!!document.querySelector(".component-external-nav-bar"),n.withExternalNavbarZxReplay=n.withExternalNavbar&&!!document.querySelector(".mod-replyBox")&&1==(null===(e=n.$parent)||void 0===e||null===(t=e.$route)||void 0===t||null===(o=t.query)||void 0===o?void 0:o.__share_flag__)}),800);case 1:case"end":return e.stop()}}),e)})),function(){var n=this,t=arguments;return new Promise((function(o,i){var r=e.apply(n,t);function a(e){u(r,o,i,a,l,"next",e)}function l(e){u(r,o,i,a,l,"throw",e)}a(void 0)}))})()},deactivated:function(){},beforeDestroy:function(){},computed:{isCurtainInteraction:function(){return this.uiType===m},isShowConditionType:function(){return this.uiType===h}},watch:{premote:{immediate:!0,handler:function(e){var n=this;e&&this.$nextTick((function(){var t,o,i,r;n.premoteNew=e,e.ad_list&&e.ad_list.length>0&&(n.advConfig=e.ad_list[0]);var a,l,s=(e.ad_list&&e.ad_list[0]||{}).component_param;try{s=JSON.parse(s)}catch(e){}n.advStyleConfig=JSON.parse(null===(t=s)||void 0===t||null===(o=t.component_style)||void 0===o?void 0:o.template),n.advPicInfo=null===d.e||void 0===d.e||null===(i=d.e.deliverySdk)||void 0===i?void 0:i.deliveryFormatPic(n.premoteNew),n.advTextInfo=null===d.e||void 0===d.e||null===(r=d.e.deliverySdk)||void 0===r?void 0:r.deliveryFormatText(n.premoteNew),n.uiType=n.advStyleConfig.uitype,n.showCondition=(s.component_content||{}).showCondition,n.isShowConditionType&&n.showCondition?d.e.busOn(n.showCondition,(function(){n.showFlag&&n.showBannerHandle(),n.showFlag=!1})):null!==(a=n.advStyleConfig)&&void 0!==a&&a.pre_wait_second?setTimeout((function(){n.showBannerHandle()}),1e3*(null===(l=n.advStyleConfig)||void 0===l?void 0:l.pre_wait_second)):n.showBannerHandle()}))}}},methods:{renderComponent:Object(l.a)(100,(function(){var e,n,t,o,i,r;if(-1!=this.premoteNew.f_carrier_path.indexOf("/")){if((null===(e=this.$parent)||void 0===e||null===(n=e.$route)||void 0===n?void 0:n.path)!=this.premoteNew.f_carrier_path&&(null===(t=this.$parent)||void 0===t||null===(o=t.$route)||void 0===o?void 0:o.name)!=this.premoteNew.f_carrier_name)return}else if((null===(i=this.$parent)||void 0===i||null===(r=i.$route)||void 0===r?void 0:r.name)!=this.premoteNew.f_carrier_path)return;!(document.querySelectorAll(".delivery-choose-bottom-banner").length>0)&&document.querySelectorAll(".delivery-container").length>0&&this.showAdv&&(document.querySelectorAll(".delivery-container")[0].insertAdjacentElement("beforeend",this.$el),this.reportShow())})),reportShow:function(){var e;null===d.e||void 0===d.e||null===(e=d.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"brow")},closeAdv:function(){var e;this.showAdv=!1,this.isAnimate=!1,null===d.e||void 0===d.e||null===(e=d.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"close")},clickAdv:function(){var e,n,t;if(d.e.setStorage(s.a,this.advConfig),null===d.e||void 0===d.e||null===(e=d.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"click"),this.isCurtainInteraction)return this.showCurtain=!0,void(null===d.e||void 0===d.e||null===(t=d.e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premoteNew,"brow"));null===d.e||void 0===d.e||null===(n=d.e.deliverySdk)||void 0===n||n.deliveryDoJump(this.premoteNew)},showBannerHandle:function(){var e,n,t=this;this.isAnimate=!0,this.showAdv=!0,c?this.reportShow():this.renderComponent(),null!==(e=this.advStyleConfig)&&void 0!==e&&e.exp_hold_s&&setTimeout((function(){t.isAnimate=!1,setTimeout((function(){t.showAdv=!1}),250)}),1e3*(null===(n=this.advStyleConfig)||void 0===n?void 0:n.exp_hold_s))},curtainImgLoadSuccess:function(){this.isCurtainImgReady=!0},curtainCloseByAnimate:function(){var e=this;this.isCurtainCloseByAnimate=!0,setTimeout((function(){var n;e.showCurtain=!1,null===d.e||void 0===d.e||null===(n=d.e.deliverySdk)||void 0===n||n.deliveryMtaAndRport(e.premoteNew,"close")}),300)}}},y=(t("85a2"),t("2877")),w=Object(y.a)(f,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(n){return n.stopPropagation(),e.closeAdv(n)},e.e1=function(n){return n.stopPropagation(),e.closeAdv(n)},e.e2=function(n){return n.stopPropagation(),e.curtainCloseByAnimate()})}),[],!1,null,"6769a695",null);n.default=w.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index-create-component":function(e,n,t){t("543d").createComponent(t("a638"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index.js");$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showAdv']],[[7],[3,'advInfo']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isAnimate']]],[[6],[[7],[3,'advPicInfo']],[3,'ad_pic']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'pop-adv']],[1,'adv-pic']],[1,'_div']],[1,'data-v-023bbe73']],[[2,'?:'],[[2,'&&'],[[7],[3,'advReadyDisplay']],[[2,'!'],[[7],[3,'isAnimate']]]],[1,'adv-popup-visible'],[1,'']]],[[2,'?:'],[[7],[3,'isCloseByAnimate']],[1,'unadv-popup-visible'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'pop-cnt-adv _div data-v-023bbe73'])
Z([[6],[[7],[3,'advPicInfo']],[3,'ad_pic']])
Z([[2,'=='],[[6],[[7],[3,'advStyleConfig']],[3,'can_close']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_v()
_(tEB,eFB)
if(_oz(z,1,e,s,gg)){eFB.wxVkey=1
var bGB=_mz(z,'view',['catchtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var oHB=_n('view')
_rz(z,oHB,'class',5,e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,6,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,7,e,s,gg)){oJB.wxVkey=1
}
xIB.wxXCkey=1
oJB.wxXCkey=1
_(bGB,oHB)
_(eFB,bGB)
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.wxml'] = [$gwx1_XC_7, './pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.wxml'] = $gwx1_XC_7( './pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp"],{"0fb7":function(t,e,o){o.r(e),getApp().globalData;var i={props:["premote"],data:function(){return{advInfo:null,advPicInfo:null,showAdv:!1,advReadyDisplay:!1,isNewStockCurtain:!1,animateShow:!0,showClose:!1,dxShareType:"2",advConfig:null,advStyleConfig:{},premoteNew:null,isCloseByAnimate:!1,styleType:"",guozhailv:"",showUninterest:!1}},computed:{lotticPicUrl:function(){var t;return null===(t=this.advPicInfo)||void 0===t?void 0:t.lottie_src},isAnimate:function(){return/^https:\/\/.*\.json$/.test(this.lotticPicUrl)}},onPageHide:function(){this.isCloseByAnimate=!1},watch:{premote:{immediate:!0,handler:function(t){var e=this;t&&this.$nextTick((function(){var o,i,n,a,s,r,l,d;if(e.premoteNew=t,t.ad_list&&t.ad_list.length>0&&(e.advConfig=t.ad_list[0]),e.advStyleConfig=JSON.parse(null==t||null===(o=t.component_param)||void 0===o||null===(i=o.component_style)||void 0===i?void 0:i.template),e.advPicInfo=e.$parent.deliveryFormatPic(e.premoteNew),e.styleType=(null===(n=e.advStyleConfig)||void 0===n?void 0:n.style_type)||"",e.showUninterest=1===(null==t||null===(a=t.component_param)||void 0===a||null===(s=a.component_info)||void 0===s?void 0:s.uninterest),(null===(r=e.advConfig.ext_properties.curtain_ipo)||void 0===r?void 0:r.length)>0)e.isNewStockCurtain=!0,e.advReadyDisplay=!0,e.advInfo=e.advConfig.ext_properties;else if("guozhai"===e.styleType){var p,c;setTimeout((function(){e.advReadyDisplay=!0}),100),e.advInfo=e.advConfig,e.guozhailv=null===(p=e.advInfo)||void 0===p||null===(c=p.ext_properties)||void 0===c?void 0:c.gznhg_earn_ratio}else e.advInfo=e.advConfig;null!==(l=e.advStyleConfig)&&void 0!==l&&l.pre_wait_second?setTimeout((function(){e.showCurtainAdv()}),1e3*(null===(d=e.advStyleConfig)||void 0===d?void 0:d.pre_wait_second)):e.showCurtainAdv()}))}}},methods:{reportShow:function(){this.$parent.deliveryReportMta(this.$parent,this.premoteNew,"yy.choose.globalcurtainadv_middle_brow"),this.$parent.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"show")},closeAdv:function(){this.showAdv=!1,this.$parent.deliveryReportMta(this.$parent,this.premoteNew,"yy.choose.globalcurtainadv_middle_close"),this.$parent.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"close")},clickAdv:function(){this.showAdv=!1,this.$parent.deliveryReportMta(this.$parent,this.premoteNew,"yy.choose.globalcurtainadv_middle_click"),this.$parent.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"click"),this.$parent.deliveryDoJump(this.$parent,this.premoteNew)},imgLoadSuccess:function(){this.advReadyDisplay=!0},imgLoadErr:function(){},confirm:function(){this.isNewStockCurtain&&(this.advReadyDisplay=!1),this.clickAdv()},close:function(){this.animateShow=!1,this.advReadyDisplay=!1,this.closeAdv()},closeByAnimate:function(){var t=this;this.isCloseByAnimate=!0,setTimeout((function(){t.closeAdv()}),300)},showCurtainAdv:function(){var t,e,o=this;this.showAdv=!0,this.reportShow(),null!==(t=this.advStyleConfig)&&void 0!==t&&t.exp_hold_s&&setTimeout((function(){o.showAdv=!1}),1e3*(null===(e=this.advStyleConfig)||void 0===e?void 0:e.exp_hold_s))},getReportBuried:function(t){var e,o;return((null===(e=this.premoteNew)||void 0===e||null===(o=e.component_param)||void 0===o?void 0:o.component_stat)||{})[t]||""},handleUninterestMore:function(){var t=this.getReportBuried("uninterest_more")||"yy.choose._globalcurtainadv_uninterest_more_click";this.$parent.deliveryReportMta(this.$parent,this.premoteNew,t)},handleUninterestNot:function(){this.showAdv=!1;var t=this.getReportBuried("uninterest")||"yy.choose._globalcurtainadv_uninterest";this.$parent.deliveryReportMta(this.$parent,this.premoteNew,t),this.$parent.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"uninterest")}}},n=(o("f109"),o("2877")),a=Object(n.a)(i,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.close()},t.e1=function(e){return e.stopPropagation(),t.confirm(e)},t.e2=function(e){return e.stopPropagation(),t.closeByAnimate()})}),[],!1,null,"023bbe73",null);e.default=a.exports},"225b":function(t,e,o){},f109:function(t,e,o){var i=o("225b");o.n(i).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp-create-component":function(t,e,o){o("543d").createComponent(o("0fb7"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/GlobalCurtainAdv/wzqmp.js");$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'currentImage']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.wxml'] = [$gwx1_XC_8, './pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.wxml'] = $gwx1_XC_8( './pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon"],{3322:function(e,t,n){n.r(t);var c=n("1aa6"),o={name:"MarketIcon",props:{market:{type:String,default:""},type:{type:String,default:""},scode:{type:String,default:""}},data:function(){return{currentImage:""}},watch:{market:function(){this.findImage()},type:function(){this.findImage()},scode:function(){this.findImage()}},created:function(){this.findImage()},methods:{findImage:function(){var e=Object(c.z)(this.market,this.type,this.scode);e&&(this.currentImage=e)}}},a=(n("fa8e"),n("2877")),s=Object(a.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"a3d1641e",null);t.default=s.exports},ce72:function(e,t,n){},fa8e:function(e,t,n){var c=n("ce72");n.n(c).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon-create-component":function(e,t,n){n("543d").createComponent(n("3322"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon.js");$gwx1_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_9 || [];
function gz$gwx1_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAdv']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'pop-adv']],[1,'adv-normal']],[1,'_div']],[1,'data-v-21ba1e4e']],[[2,'?:'],[[7],[3,'advReadyDisplay']],[1,'adv-popup-visible'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'ipo pop-new-wrapper _div data-v-21ba1e4e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'showType']],[1,'has-new']],[[7],[3,'advReadyDisplay']]])
Z([3,'pop-new-list _div data-v-21ba1e4e'])
Z([[2,'>'],[[6],[[6],[[7],[3,'sgInfo']],[3,'sgStock']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'sgInfo']],[3,'sgStock']])
Z([3,'code'])
Z([3,'__l'])
Z([3,'m-icon data-v-21ba1e4e'])
Z([[6],[[7],[3,'item']],[3,'market']])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[2,'+'],[1,'35dcf6e0-1-'],[[7],[3,'index']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'sgInfo']],[3,'sgBond']],[3,'length']],[1,0]])
Z(z[19])
Z(z[10])
Z(z[11])
Z([[6],[[7],[3,'sgInfo']],[3,'sgBond']])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,0]],[[6],[[7],[3,'item']],[3,'market']],[1,'zhai']])
Z(z[17])
Z([[2,'+'],[1,'35dcf6e0-2-'],[[7],[3,'index']]])
Z([[2,'&&'],[[7],[3,'showScrollMask']],[[2,'!'],[[7],[3,'isLiteMode']]]])
Z(z[30])
Z([[2,'!=='],[[7],[3,'showType']],[1,'no-new']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'showType']],[1,'no-new']],[[7],[3,'profitRate']]])
Z([3,'pop-profit-rate _div data-v-21ba1e4e'])
Z([3,'left-stock _div data-v-21ba1e4e'])
Z([[7],[3,'isLiteMode']])
Z([[2,'!'],[[7],[3,'isLiteMode']]])
Z(z[36])
Z(z[37])
Z([3,'right-bond _div data-v-21ba1e4e'])
Z(z[36])
Z(z[37])
Z(z[36])
Z(z[37])
Z([[4],[[5],[[5],[[5],[[5],[1,'pop-new-btn-wrap']],[1,'_div']],[1,'data-v-21ba1e4e']],[[2,'?:'],[[2,'==='],[[7],[3,'showType']],[1,'has-new']],[1,'btn-has-new'],[1,'']]]])
Z(z[1])
Z([[4],[[5],[[5],[[5],[1,'pop-new-btn']],[1,'data-v-21ba1e4e']],[[2,'?:'],[[2,'==='],[[7],[3,'showType']],[1,'has-new']],[1,'has-share'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'showType']],[1,'has-new']],[[2,'!'],[[7],[3,'isLiteMode']]]])
Z([[2,'=='],[[6],[[7],[3,'advStyleConfig']],[3,'can_close']],[1,1]])
Z([[2,'&&'],[[7],[3,'showUninterest']],[[2,'!'],[[7],[3,'isLiteMode']]]])
Z(z[14])
Z(z[1])
Z(z[1])
Z([3,'data-v-21ba1e4e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^not']],[[4],[[5],[[4],[[5],[1,'handleUninterestNot']]]]]]]],[[4],[[5],[[5],[1,'^more']],[[4],[[5],[[4],[[5],[1,'handleUninterestMore']]]]]]]]])
Z([3,'35dcf6e0-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_9=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_9_1()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'view',['catchtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var oPB=_mz(z,'view',['catchtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',8,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,9,e,s,gg)){xWB.wxVkey=1
var o2B=_v()
_(xWB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_mz(z,'market-icon',['bind:__l',14,'class',1,'market',2,'scode',3,'vueId',4],[],l5B,o4B,gg)
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=4
_2z(z,12,c3B,e,s,gg,o2B,'item','index','code')
var h1B=_v()
_(xWB,h1B)
if(_oz(z,19,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,20,e,s,gg)){oXB.wxVkey=1
var b9B=_v()
_(oXB,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'market-icon',['bind:__l',25,'class',1,'market',2,'scode',3,'vueId',4],[],oBC,xAC,gg)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,23,o0B,e,s,gg,b9B,'item','index','code')
}
var fYB=_v()
_(oVB,fYB)
if(_oz(z,30,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oVB,cZB)
if(_oz(z,31,e,s,gg)){cZB.wxVkey=1
}
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
cZB.wxXCkey=1
_(lQB,oVB)
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,32,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,33,e,s,gg)){tSB.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',34,e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',35,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,36,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,37,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,38,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(cGC,tKC)
if(_oz(z,39,e,s,gg)){tKC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
_(oFC,cGC)
var eLC=_n('view')
_rz(z,eLC,'class',40,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,41,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,42,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,43,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,44,e,s,gg)){oPC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
_(oFC,eLC)
_(tSB,oFC)
}
var fQC=_n('view')
_rz(z,fQC,'class',45,e,s,gg)
var hSC=_mz(z,'button',['catchtap',46,'class',1,'data-event-opts',2],[],e,s,gg)
_(fQC,hSC)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,49,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
_(oPB,fQC)
var eTB=_v()
_(oPB,eTB)
if(_oz(z,50,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(oPB,bUB)
if(_oz(z,51,e,s,gg)){bUB.wxVkey=1
var oTC=_mz(z,'uninterest',['bind:__l',52,'bind:more',1,'bind:not',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(bUB,oTC)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
bUB.wxXCkey=3
_(cOB,oPB)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.wxml'] = [$gwx1_XC_9, './pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.wxml'] = $gwx1_XC_9( './pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index"],{"98fa":function(e,t,n){},d7a0:function(e,t,n){n.r(t);var o,r,i=n("a34a"),a=n.n(i),s=n("9d32"),l=n("182c"),c=n("8786"),d=n("9051");function u(e,t,n,o,r,i,a){try{var s=e[i](a),l=s.value}catch(e){return void n(e)}s.done?t(l):Promise.resolve(l).then(o,r)}function p(e){return function(){var t=this,n=arguments;return new Promise((function(o,r){var i=e.apply(t,n);function a(e){u(i,o,r,a,s,"next",e)}function s(e){u(i,o,r,a,s,"throw",e)}a(void 0)}))}}function v(e){return function(e){if(Array.isArray(e))return h(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return h(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return h(e,t)}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function h(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,o=new Array(t);n<t;n++)o[n]=e[n];return o}var m=d.e.ENV===d.a.MP,f=["mpwzq","wzqlight"].includes("mpwzq"),g=new Map([["sz","0"],["sh","1"],["zhai","zhai"]]),y=!("miniprogram"!==(null===(o=window)||void 0===o?void 0:o.__wxjs_environment)&&!/miniProgram/.test(null===(r=navigator)||void 0===r?void 0:r.userAgent)),w={inject:["tradeFunc"],props:["premote"],components:{uninterest:function(){n.e("/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index").then(function(){return resolve(n("b2d4"))}.bind(null,n)).catch(n.oe)},MarketIcon:function(){Promise.all([n.e("common/vendor"),n.e("/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/MarketIcon")]).then(function(){return resolve(n("3322"))}.bind(null,n)).catch(n.oe)}},data:function(){return{showAdv:!1,advReadyDisplay:!1,advConfig:null,advStyleConfig:{},premoteNew:null,profitRate:null,sgInfo:null,popTitle:"",buttonTitle:"",showType:"",IS_MINA:y,showUninterest:!1,isLiteMode:f}},computed:{showScrollMask:function(){var e,t,n,o,r,i;return(null===(e=this.sgInfo)||void 0===e?void 0:e.sgStock.length)>0&&(null===(t=this.sgInfo)||void 0===t?void 0:t.sgBond.length)>0?this.sgInfo.sgStock.length+this.sgInfo.sgBond.length>2:(null===(n=this.sgInfo)||void 0===n||null===(o=n.sgStock)||void 0===o?void 0:o.length)>3||(null===(r=this.sgInfo)||void 0===r||null===(i=r.sgBond)||void 0===i?void 0:i.length)>3}},watch:{premote:{immediate:!0,handler:function(e){var t=this;e&&this.$nextTick((function(){var n,o,r,i,a,s;t.getData(),t.premoteNew=e,e.ad_list&&e.ad_list.length>0&&(t.advConfig=e.ad_list[0]);var l=null==e||null===(n=e.component_param)||void 0===n?void 0:n.component_content;t.advStyleConfig=JSON.parse(null==e||null===(o=e.component_param)||void 0===o||null===(r=o.component_style)||void 0===r?void 0:r.template),t.showType=t.advStyleConfig.show_type||"no-new",t.showUninterest=1===(null==e||null===(i=e.component_param)||void 0===i||null===(a=i.component_info)||void 0===a?void 0:a.uninterest);var c,d="has-new"===t.showType?"今日新股新债申购提醒":"热门打新享收益",u="has-new"===t.showType?"一键打新":"极速开户，享打新收益";t.popTitle=(null==l?void 0:l.main_text)||d,t.buttonTitle=(null==l?void 0:l.button_text)||u,t.$emit("showAdv",!0),t.showAdv=!0,m?t.reportShow():t.renderComponent(),null!==(s=t.advStyleConfig)&&void 0!==s&&s.exp_hold_s&&setTimeout((function(){t.showAdv=!1}),1e3*(null===(c=t.advStyleConfig)||void 0===c?void 0:c.exp_hold_s))}))}}},methods:{setStyle:function(e){var t=!!/^-/.test(e),n=Number(e);return e?0===n||"--"===e?"grey":t?"green":"red":"grey"},getProfitRate:function(e,t){var n=(null==e?void 0:e.summary)||{};return{stockProfit:Math.round(+n.avgProfit)||"",stockRate:n.zhubanTotal?((n.zhubanTotal-n.zhubanPofa)/n.zhubanTotal*100).toFixed(1):"--",bondProfit:Math.round(+t.pjmqhlje)||"",bondRate:t.sssl?((t.sssl-t.pfsl)/t.sssl*100).toFixed(1):"--"}},getSgInfo:function(e,t){return{sgStock:((null==e?void 0:e.sgrq)||[]).map((function(e){var t=e.symbol.substring(0,2);return{market:g.get(t)||"",code:e.symbol.substring(2),name:e.name,price:(+e.price).toFixed(2)||"",marketRate:(+e.syl).toFixed(2)||""}})),sgBond:((null==t?void 0:t.jrsg)||[]).map((function(e){var t=e.symbol.substring(0,2);return{market:g.get(t)||"",code:e.symbol.substring(2),name:e.name||"",price:Math.round(+e.fxj)||"",predictRate:e.predict_profit_rate||""}}))}},getData:function(){var e=this;Promise.all([this.getHSNewStock(),this.getHSNewBond()]).then((function(t){e.profitRate=e.getProfitRate.apply(e,v(t)),e.sgInfo=e.getSgInfo.apply(e,v(t)),e.advReadyDisplay=!0})).catch((function(e){}))},getHSNewStock:function(){return p(a.a.mark((function e(){var t,n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,t={app:"wzq",market:"hs",detail:1,sgrq:1,period:90},e.next=4,Object(c.b)(t);case 4:return n=e.sent,e.abrupt("return",null==n?void 0:n.data);case 8:throw e.prev=8,e.t0=e.catch(0),{retcode:"request-fail",retmsg:"沪深新股请求失败"};case 11:case"end":return e.stop()}}),e,null,[[0,8]])})))()},getHSNewBond:function(){return p(a.a.mark((function e(){var t,n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,t={app:"wzq",market:"hs",period:90},e.next=4,Object(c.a)(t);case 4:return n=e.sent,e.abrupt("return",null==n?void 0:n.data);case 8:throw e.prev=8,e.t0=e.catch(0),{retcode:"request-fail",retmsg:"沪深新债请求失败"};case 11:case"end":return e.stop()}}),e,null,[[0,8]])})))()},renderComponent:Object(s.a)(100,(function(){var e,t,n,o,r,i;if(-1!=this.premoteNew.f_carrier_path.indexOf("/")){if((null===(e=this.$parent)||void 0===e||null===(t=e.$route)||void 0===t?void 0:t.path)!=this.premoteNew.f_carrier_path&&(null===(n=this.$parent)||void 0===n||null===(o=n.$route)||void 0===o?void 0:o.name)!=this.premoteNew.f_carrier_name)return}else if((null===(r=this.$parent)||void 0===r||null===(i=r.$route)||void 0===i?void 0:i.name)!=this.premoteNew.f_carrier_path)return;!(document.querySelectorAll(".delivery-global-curtain-adv").length>0)&&document.querySelectorAll(".delivery-container").length>0&&(document.querySelectorAll(".delivery-container")[0].insertAdjacentElement("afterend",this.$el),this.reportShow(),document.body.style.overflow="hidden")})),getReportBuried:function(e){var t,n;return((null===(t=this.premoteNew)||void 0===t||null===(n=t.component_param)||void 0===n?void 0:n.component_stat)||{})[e]||""},reportShow:function(){var e;null===d.e||void 0===d.e||null===(e=d.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"brow")},closeAdv:function(){var e;this.showAdv=!1,m||(document.body.style.overflow=""),null===d.e||void 0===d.e||null===(e=d.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"close")},doNothing:function(){},clickAdv:function(){var e,t,n,o,r=this;this.showAdv=!1,d.e.setStorage(l.a,this.advConfig);var i=(null===(e=this.advConfig)||void 0===e||null===(t=e.ext_properties)||void 0===t?void 0:t.stat)||"unknown_dp_stat";if(null===d.e||void 0===d.e||null===(n=d.e.deliverySdk)||void 0===n||n.deliveryMtaAndRport(this.premoteNew,"click"),"has-new"!==this.showType)null===d.e||void 0===d.e||null===(o=d.e.deliverySdk)||void 0===o||o.deliveryDoJump(this.premoteNew);else{if(y)return void(location.href="https://zqact04.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=".concat("unknown_dp_stat"===i?"Ogm88p00qb368":i));var a=this.tradeFunc.isBind();setTimeout((function(){if(a)r.tradeFunc.navToBrokerPage({name:"NewStock",stat:i});else if(r.isLiteMode)r.tradeFunc.navToApplyIndex({stat:i});else{var e="https://wzq.tenpay.com/mp/v2/index.html#/hangqingxinzhai?type=stock&scroll_pos=jrsg&market=hs&stat=".concat(i);d.e.locationTo(e)}}),200)}},confirm:function(){m||(document.body.style.overflow=""),this.advReadyDisplay=!1,this.clickAdv()},close:function(){this.advReadyDisplay=!1,this.closeAdv(),this.$emit("closeAdv")},handleDxShare:function(){var e=this;m||(document.body.style.overflow=""),setTimeout((function(){e.advReadyDisplay=!1,e.showAdv=!1,d.e.locationTo("https://wzq.tenpay.com/mp/v2/index.html#/hangqingxinzhai?type=stock&scroll_pos=jrsg&market=hs&share_guide=1")}),300)},handleUninterestMore:function(){var e=this.getReportBuried("uninterest_more")||"yy.choose.zixuan_curtain_newstock_uninterest_more_click";this.deliveryReportMta(this.$parent,this.premoteNew,e)},handleUninterestNot:function(){this.showAdv=!1;var e=this.getReportBuried("uninterest")||"yy.choose.zixuan_curtain_newstock_uninterest";this.deliveryReportMta(this.$parent,this.premoteNew,e),this.reportQianjiGo(this.$parent,this.advConfig.dp_ctx,"uninterest")}}},b=(n("e1d7"),n("2877")),_=Object(b.a)(w,(function(){var e=this,t=(e.$createElement,e._self._c,e.showAdv&&"no-new"===e.showType&&e.profitRate?e.setStyle(e.profitRate.stockRate):null),n=e.showAdv&&"no-new"===e.showType&&e.profitRate?e.setStyle(e.profitRate.stockProfit):null,o=e.showAdv&&"no-new"===e.showType&&e.profitRate?e.setStyle(e.profitRate.bondRate):null,r=e.showAdv&&"no-new"===e.showType&&e.profitRate?e.setStyle(e.profitRate.bondProfit):null;e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.close()},e.e1=function(t){return t.stopPropagation(),e.doNothing(t)},e.e2=function(t){return t.stopPropagation(),e.confirm(t)},e.e3=function(t){return t.stopPropagation(),e.handleDxShare(t)},e.e4=function(t){return t.stopPropagation(),e.close()}),e.$mp.data=Object.assign({},{$root:{m0:t,m1:n,m2:o,m3:r}})}),[],!1,null,"21ba1e4e",null);t.default=_.exports},e1d7:function(e,t,n){var o=n("98fa");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index-create-component":function(e,t,n){n("543d").createComponent(n("d7a0"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/NewStock/index.js");$gwx1_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_10 || [];
function gz$gwx1_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mina-redpoint-wrapper _div data-v-3cbaf0ea'])
Z([[2,'&&'],[[7],[3,'redpointShow']],[[7],[3,'showdot']]])
Z([[2,'&&'],[[7],[3,'redpointShow']],[[7],[3,'shownum']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_10=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_10_1()
var oVC=_n('view')
_rz(z,oVC,'class',0,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
}
else{lWC.wxVkey=2
var aXC=_v()
_(lWC,aXC)
if(_oz(z,2,e,s,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
}
lWC.wxXCkey=1
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.wxml'] = [$gwx1_XC_10, './pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.wxml'] = $gwx1_XC_10( './pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp"],{"0210":function(e,t,n){n.r(t);var o=n("9051"),a=n("ed09"),c=n("d657"),r={props:{premote:{type:Object,default:null},positionName:{type:String,required:!0}},setup:function(e){var t=Object(a.ref)(!1),n=Object(a.ref)(!1),r=Object(a.ref)(!1),l=Object(a.ref)(0),u=Object(c.a)();return Object(a.watch)((function(){return e.premote}),(function(a){try{var c;if(a)return JSON.parse(a.component_info).position_name===e.positionName?(t.value=!0,r.value=+JSON.parse(JSON.parse(a.ad_list[0].dp_ctx).strategy_info).message_num||0,l.value=r.value,r.value||(n.value=!0),r.value>99&&(r.value="99+"),void(null===o.e||void 0===o.e||null===(c=o.e.deliverySdk)||void 0===c||c.deliveryMtaAndRport(a,"brow",{msg_num:l.value?l.value:"",red_type:l.value?1:2}))):void(t.value=!1);t.value=!1}catch(e){t.value=!1}}),{immediate:!0,deep:!0}),Object(a.onBeforeUnmount)((function(){t.value=!1})),Object(a.onDeactivated)((function(){t.value=!1})),{redpointShow:t,redpointClick:function(){var n;t.value&&(null===o.e||void 0===o.e||null===(n=o.e.deliverySdk)||void 0===n||n.deliveryMtaAndRport(e.premote,"click",{msg_num:l.value?l.value:"",red_type:l.value?1:2})),t.value=!1},shownum:r,showdot:n,detectIos:u}}},l=(n("2597"),n("2877")),u=Object(l.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,"3cbaf0ea",null);t.default=u.exports},2597:function(e,t,n){var o=n("f8f6");n.n(o).a},f8f6:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp-create-component":function(e,t,n){n("543d").createComponent(n("0210"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp.js");$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'redpoint-place-holder _div data-v-6e0a01fc'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'redpointClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([3,'data-v-6e0a01fc vue-ref'])
Z([3,'redpointref'])
Z([[7],[3,'name']])
Z([[7],[3,'minaredpoint']])
Z([3,'d0a6c2f4-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var eZC=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var b1C=_mz(z,'redpoint',['bind:__l',3,'class',1,'data-ref',2,'positionName',3,'premote',4,'vueId',5],[],e,s,gg)
_(eZC,b1C)
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.wxml'] = [$gwx1_XC_11, './pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.wxml'] = $gwx1_XC_11( './pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp"],{9175:function(e,n,o){var t=o("e8ef");o.n(t).a},ab7a:function(e,n,o){o.r(n);var t=o("ed09"),c={name:"qianjiRedPointPlaceHolder",components:{redpoint:function(){Promise.all([o.e("/pages/asyncCom/st-act-premotes/common/vendor"),o.e("common/vendor"),o.e("/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/mp")]).then(function(){return resolve(o("0210"))}.bind(null,o)).catch(o.oe)}},props:{name:{type:String,required:!0},minaredpoint:{type:Object,default:null}},setup:function(){var e=Object(t.getCurrentInstance)().proxy||Object(t.getCurrentInstance)();return{redpointClick:function(){e.$refs.redpointref.redpointClick()}}}},a=(o("9175"),o("2877")),r=Object(a.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"6e0a01fc",null);n.default=r.exports},e8ef:function(e,n,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp-create-component":function(e,n,o){o("543d").createComponent(o("ab7a"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp.js");$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.wxml'] = [$gwx1_XC_12, './pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.wxml'] = $gwx1_XC_12( './pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index"],{b2d4:function(e,n,t){t.r(n);var o={data:function(){return{showMore:!0}},methods:{handleMore:function(){this.showMore=!1,this.$emit("more")},handleNot:function(){this.$emit("not")}}},s=(t("c10b"),t("2877")),a=Object(s.a)(o,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(n){return n.stopPropagation(),e.handleMore(n)},e.e1=function(n){return n.stopPropagation(),e.handleNot(n)})}),[],!1,null,"41ea8176",null);n.default=a.exports},c10b:function(e,n,t){var o=t("da6f");t.n(o).a},da6f:function(e,n,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index-create-component":function(e,n,t){t("543d").createComponent(t("b2d4"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/Uninterest/index.js");$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'title']],[[7],[3,'subTitle']]],[[7],[3,'cardId']]])
Z([3,'__e'])
Z([3,'card _div data-v-48c0a3a7'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toggleSelect']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'isRecomm']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var o4C=_v()
_(r,o4C)
if(_oz(z,0,e,s,gg)){o4C.wxVkey=1
var f5C=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,4,e,s,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
_(o4C,f5C)
}
o4C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.wxml'] = [$gwx1_XC_13, './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.wxml'] = $gwx1_XC_13( './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card"],{"59ce":function(e,c,o){},"6dac":function(e,c,o){var t=o("59ce");o.n(t).a},"74ef":function(e,c,o){o.r(c);var t={props:["title","subTitle","selected","cardId","isRecomm"],methods:{toggleSelect:function(e){this.$emit("toggle",e)}}},s=(o("6dac"),o("2877")),n=Object(s.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"48c0a3a7",null);c.default=n.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card-create-component":function(e,c,o){o("543d").createComponent(o("74ef"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card.js");$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'mask-wrap']],[1,'_div']],[1,'data-v-140a7855']],[[2,'?:'],[[7],[3,'maskAppear']],[1,'mask-appear'],[1,'']]],[[2,'?:'],[[7],[3,'maskDisappear']],[1,'mask-disappear'],[1,'']]],[[2,'?:'],[[7],[3,'isLightH5']],[1,'wzq-h5'],[1,'']]],[[2,'?:'],[[7],[3,'showTaskMask']],[1,'mask-task'],[1,'']]]])
Z([[2,'==='],[[7],[3,'curStep']],[1,1]])
Z([[6],[[7],[3,'premoteData']],[3,'pic1']])
Z([[2,'==='],[[7],[3,'curStep']],[1,2]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'step2']],[1,'content-wrap']],[1,'_div']],[1,'data-v-140a7855']],[[2,'?:'],[[7],[3,'step2Appear']],[1,'step2-appear'],[1,'']]],[[2,'?:'],[[7],[3,'step2Disappear']],[1,'step2-disappear'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[1,'margin-top:'],[[2,'+'],[[7],[3,'topHeight']],[1,'px']]],[1,';']])
Z([[7],[3,'isLightH5']])
Z([[2,'!'],[[7],[3,'isLightH5']]])
Z([3,'card-wrap _div data-v-140a7855'])
Z(z[7])
Z([3,'__l'])
Z([3,'__e'])
Z([[6],[[7],[3,'premoteData']],[3,'cardId1']])
Z([3,'data-v-140a7855'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggle']],[[4],[[5],[[4],[[5],[[5],[1,'toggleCardSwitch']],[[4],[[5],[1,1]]]]]]]]]]])
Z([3,'true'])
Z([[7],[3,'card1Selected']])
Z([[6],[[7],[3,'premoteData']],[3,'cardSubtitle1']])
Z([[6],[[7],[3,'premoteData']],[3,'cardTitle1']])
Z([3,'1feb9eee-1'])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'premoteData']],[3,'cardId2']])
Z(z[14])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggle']],[[4],[[5],[[4],[[5],[[5],[1,'toggleCardSwitch']],[[4],[[5],[1,2]]]]]]]]]]])
Z([[7],[3,'card2Selected']])
Z([[6],[[7],[3,'premoteData']],[3,'cardSubtitle2']])
Z([[6],[[7],[3,'premoteData']],[3,'cardTitle2']])
Z([3,'1feb9eee-2'])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'premoteData']],[3,'cardId3']])
Z(z[14])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggle']],[[4],[[5],[[4],[[5],[[5],[1,'toggleCardSwitch']],[[4],[[5],[1,3]]]]]]]]]]])
Z([[7],[3,'card3Selected']])
Z([[6],[[7],[3,'premoteData']],[3,'cardSubtitle3']])
Z([[6],[[7],[3,'premoteData']],[3,'cardTitle3']])
Z([3,'1feb9eee-3'])
Z(z[7])
Z([[7],[3,'customizable']])
Z([[7],[3,'showTaskMask']])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[14])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeTaskMask']],[[4],[[5],[[4],[[5],[1,'closeTaskMask']]]]]]]],[[4],[[5],[[5],[1,'^showTaskAgreeMask']],[[4],[[5],[[4],[[5],[1,'showTaskAgreeMask']]]]]]]]])
Z([3,'1feb9eee-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
var o8C=_v()
_(r,o8C)
if(_oz(z,0,e,s,gg)){o8C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',1,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,2,e,s,gg)){o0C.wxVkey=1
var tCD=_v()
_(o0C,tCD)
if(_oz(z,3,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,4,e,s,gg)){lAD.wxVkey=1
var eDD=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,7,e,s,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,8,e,s,gg)){oFD.wxVkey=1
}
var oHD=_n('view')
_rz(z,oHD,'class',9,e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,10,e,s,gg)){fID.wxVkey=1
}
var cJD=_mz(z,'card',['bind:__l',11,'bind:toggle',1,'cardId',2,'class',3,'data-event-opts',4,'isRecomm',5,'selected',6,'subTitle',7,'title',8,'vueId',9],[],e,s,gg)
_(oHD,cJD)
var hKD=_mz(z,'card',['bind:__l',21,'bind:toggle',1,'cardId',2,'class',3,'data-event-opts',4,'selected',5,'subTitle',6,'title',7,'vueId',8],[],e,s,gg)
_(oHD,hKD)
var oLD=_mz(z,'card',['bind:__l',30,'bind:toggle',1,'cardId',2,'class',3,'data-event-opts',4,'selected',5,'subTitle',6,'title',7,'vueId',8],[],e,s,gg)
_(oHD,oLD)
fID.wxXCkey=1
_(eDD,oHD)
var xGD=_v()
_(eDD,xGD)
if(_oz(z,39,e,s,gg)){xGD.wxVkey=1
var cMD=_v()
_(xGD,cMD)
if(_oz(z,40,e,s,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
}
else{xGD.wxVkey=2
}
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
_(lAD,eDD)
}
var aBD=_v()
_(c9C,aBD)
if(_oz(z,41,e,s,gg)){aBD.wxVkey=1
var oND=_mz(z,'task-mask',['bind:__l',42,'bind:closeTaskMask',1,'bind:showTaskAgreeMask',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(aBD,oND)
}
o0C.wxXCkey=1
lAD.wxXCkey=1
lAD.wxXCkey=3
aBD.wxXCkey=1
aBD.wxXCkey=3
_(o8C,c9C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.wxml'] = [$gwx1_XC_14, './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.wxml'] = $gwx1_XC_14( './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index"],{4448:function(e,t,r){},"527e":function(e,t,r){var o=r("4448");r.n(o).a},7752:function(e,t,r){r.r(t);var o=r("a34a"),i=r.n(o),n=(r("9051"),r("6854"));function s(e){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function c(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,o)}return r}function a(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?c(Object(r),!0).forEach((function(t){u(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):c(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function u(e,t,r){return(t=function(e){var t=function(e,t){if("object"!==s(e)||null===e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var o=r.call(e,t||"default");if("object"!==s(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===s(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function p(e,t,r,o,i,n,s){try{var c=e[n](s),a=c.value}catch(e){return void r(e)}c.done?t(a):Promise.resolve(a).then(o,i)}function l(e){return function(){var t=this,r=arguments;return new Promise((function(o,i){var n=e.apply(t,r);function s(e){p(n,o,i,s,c,"next",e)}function c(e){p(n,o,i,s,c,"throw",e)}s(void 0)}))}}var d={props:["premote"],inject:{stockBridge:{default:function(){return{}}},SubscribeApi:{},userInfo:{}},components:{Card:function(){r.e("/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/card").then(function(){return resolve(r("74ef"))}.bind(null,r)).catch(r.oe)},taskMask:function(){r.e("/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask").then(function(){return resolve(r("8bfb"))}.bind(null,r)).catch(r.oe)}},data:function(){return{isLightH5:!1,show:!0,premoteData:{buttonText1:"",buttonText2:"",cardId1:"",cardId2:"",cardId3:"",cardSubtitle1:"",cardSubtitle2:"",cardSubtitle3:"",cardTitle1:"",cardTitle2:"",cardTitle3:"",mainText1:"",mainText2:"",pic1:"https://st.gtimg.com/wuji/pics/wzq_operation_test/7TwtBnzb.png",subText1:"",subText2:""},curStep:1,card1Selected:!0,card2Selected:!1,card3Selected:!1,maskAppear:!1,maskDisappear:!1,step1Appear:!1,step1Disappear:!1,step2Appear:!1,step2Disappear:!1,topHeight:wx.getMenuButtonBoundingClientRect()+28,customizable:!1,showTaskMask:!1,customHomeData:{}}},watch:{premote:{immediate:!0,handler:function(e){var t,r,o,i=this,n=(e&&e.ad_list&&e.ad_list[0]||{}).component_param,s=e.dp_ctx;try{n=JSON.parse(n)}catch(e){}null===(r=this.stockBridge)||void 0===r||null===(o=r.deliverySdk)||void 0===o||o.deliveryMtaAndRport(this.premote,"show"),this.premoteData=n.component_content||{},this.componentStat=(null===(t=n)||void 0===t?void 0:t.component_stat)||{},this.dpCtx=s,setTimeout((function(){i.step1Appear=!0,i.maskAppear=!0}),100)}}},mounted:function(){var e=this;this.stockBridge.busOn("growth-welcome-judgecustiomer",l(i.a.mark((function t(){var r;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:t.prev=0,t.next=7;break;case 4:r=t.sent,e.customHomeData=r,1===r.status&&(e.show=!0,e.curStep=0,e.stockBridge.report("yy.custom_task.home_brow_popup"),setTimeout((function(){e.showTaskMask=!0,e.maskAppear=!0,e.maskDisappear=!1}),300));case 7:t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0);case 12:case"end":return t.stop()}}),t,null,[[0,9]])})))),this.stockBridge.busOn("growth-close-welcome",(function(t){e.maskDisappear=!0,setTimeout((function(){e.show=!1,e.showTaskMask=!1}),300),t&&(e.customHomeData.agreement=!0),e.stockBridge.busEmit("growth-task-ball-show",e.customHomeData)}))},destroyed:function(){this.stockBridge.busOff("growth-welcome-judgecustiomer"),this.stockBridge.busOff("growth-qianji-welcome-show")},methods:{init:function(){var e=this;return l(i.a.mark((function t(){var r,o,s,c,a;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.curStep=2,e.step1Appear=!1,e.step1Disappear=!1,e.step2Appear=!0,e.step2Disappear=!0,e.$nextTick((function(){e.renderComponent()})),t.next=8,Object(n.b)();case 8:r=t.sent,o=null==r?void 0:r.data,s=o.retcode,c=o.customizable,a=void 0!==c&&c,0==+s&&(e.customizable=a);case 11:case"end":return t.stop()}}),t)})))()},renderComponent:function(){var e,t,r,o;if(this.isLightH5){if((null===(e=this.$parent)||void 0===e||null===(t=e.$route)||void 0===t?void 0:t.name)!==this.premote.f_carrier_name)return}else if(-1!==this.premote.f_carrier_path.indexOf("/")){var i,n;if((null===(i=this.$parent)||void 0===i||null===(n=i.$route)||void 0===n?void 0:n.path)!==this.premote.f_carrier_path)return}else{var s,c;if((null===(s=this.$parent)||void 0===s||null===(c=s.$route)||void 0===c?void 0:c.name)!==this.premote.f_carrier_path)return}!(document.querySelectorAll(".mask-wrap").length>0)&&document.querySelectorAll(".delivery-container").length>0&&(document.querySelectorAll(".delivery-container")[0].insertAdjacentElement("afterend",this.$el),null===(r=this.stockBridge)||void 0===r||null===(o=r.deliverySdk)||void 0===o||o.deliveryMtaAndRport(this.premote,"show"))},toggleCardSwitch:function(e){var t="card".concat(e,"Selected");this[t]=!this[t];var r=this[t]?"check":"uncheck";this.stockBridge.report("act.choose.welcome.".concat(r,"_").concat(this.premoteData["cardId".concat(e)]))},nextStep:function(){var e=this;this.stockBridge.report("act.choose.welcome.click_next"),this.step1Disappear=!0,setTimeout((function(){e.curStep=2,e.appearStep2()}),200)},appearStep2:function(){var e=this;setTimeout((function(){e.step2Appear=!0}),100)},disAppearAll:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.step2Disappear=!0,this.maskDisappear=!0,setTimeout((function(){e.show=!1,"skip"===t&&e.stockBridge.busEmit("growth-welcome-judgecustiomer")}),340)},clickSkip:function(){var e,t;null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"close"),this.stockBridge.report("act.choose.welcome.click_skip"),this.disAppearAll("skip")},clickSubscribe:function(){var e,t,r=this;this.disAppearAll("sub"),null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"click");var o=[],i=this.premoteData;["card1Selected","card2Selected","card3Selected"].forEach((function(e,t){r[e]&&o.push(i["cardId".concat(t+1)])})),o.length&&this.submitSubscribe(o)},closeTaskMask:function(){var e=this;this.maskDisappear=!0,setTimeout((function(){e.show=!1,e.showTaskMask=!1}),300),this.stockBridge.busEmit("growth-task-ball-show",this.customHomeData)},showTaskAgreeMask:function(){var e,t,r,o=this,i=null===(e=this.customHomeData)||void 0===e||null===(t=e.task_list.filter((function(e){return"new"===e.package_name})))||void 0===t||null===(r=t[0])||void 0===r?void 0:r.tasks,n=null==i?void 0:i.filter((function(e){return 0===e.status}))[0];if(this.customHomeData.agreement)return this.maskDisappear=!0,setTimeout((function(){o.show=!1,o.showTaskMask=!1}),300),this.stockBridge.busEmit("growth-custom-task-on",a(a({},n),{},{actid:1219,tasktype:"custom",done:!1,visible:!0})),void this.stockBridge.busEmit("growth-task-ball-show",this.customHomeData);this.stockBridge.busEmit("growth-task-agreemask-show",n)},submitSubscribe:function(e){var t,r=this;e.forEach((t=l(i.a.mark((function e(t){var o,n,s,c,a,u,p,l,d,m,h;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("priceremind"!==t){e.next=12;break}return e.next=3,r.SubscribeApi.queryPriceremind({scode:"000001",market:"1"});case 3:return s=e.sent,c=s.qlist,a=c&&c[0]||{},u=a.upprice,p=a.downprice,l=a.upswitch,d=a.downswitch,m={scode:"000001",market:"1",subs_type:"0",upzdfprice:"3",upzdfflag:"1",downzdfprice:"3",downzdfflag:"1",upprice:u||"",downprice:p||"",upflag:l||"0",downflag:d||"0"},e.next=10,r.SubscribeApi.updatePriceRemind(m);case 10:e.next=14;break;case 12:return e.next=14,r.SubscribeApi.userSetting({subscribe:t});case 14:h=r.isLightH5?"get":"getPromise",null===(o=r.userInfo)||void 0===o||null===(n=o[h])||void 0===n||n.call(o).then((function(e){setTimeout((function(){"0"===e.subscribe?r.stockBridge.busEmit("growth-follow-guide-show"):r.stockBridge.busEmit("growth-welcome-judgecustiomer")}),500)}));case 16:case"end":return e.stop()}}),e)}))),function(e){return t.apply(this,arguments)}))}}},m=(r("527e"),r("2877")),h=Object(m.a)(d,(function(){this.$createElement;this._self._c}),[],!1,null,"140a7855",null);t.default=h.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index-create-component":function(e,t,r){r("543d").createComponent(r("7752"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/index.js");$gwx1_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_15 || [];
function gz$gwx1_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_15=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.wxml'] = [$gwx1_XC_15, './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.wxml'] = $gwx1_XC_15( './pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask"],{"167c":function(e,s,o){},"8bfb":function(e,s,o){o.r(s);var t=o("ed09"),c={setup:function(e,s){var o=s.emit,c=Object(t.ref)(!0);return{showContent:c,closeTaskSemi:function(){c.value=!1,o("closeTaskMask",!1)},startTask:function(){o("showTaskAgreeMask")}}}},n=(o("f88f"),o("2877")),a=Object(n.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"03d73830",null);s.default=a.exports},f88f:function(e,s,o){var t=o("167c");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask-create-component":function(e,s,o){o("543d").createComponent(o("8bfb"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/Welcome/taskMask.js");$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'enable']])
Z([3,'wx-open-weapp _div data-v-7c46d1ac'])
Z([[2,'&&'],[[7],[3,'isWeixin']],[[2,'!'],[[7],[3,'isMiniprogram']]]])
Z([[7],[3,'isMiniprogram']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
var tQD=_v()
_(r,tQD)
if(_oz(z,0,e,s,gg)){tQD.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',1,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,2,e,s,gg)){bSD.wxVkey=1
}
else{bSD.wxVkey=2
var oTD=_v()
_(bSD,oTD)
if(_oz(z,3,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
}
var xUD=_n('slot')
_(eRD,xUD)
bSD.wxXCkey=1
_(tQD,eRD)
}
tQD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.wxml'] = [$gwx1_XC_16, './pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.wxml'] = $gwx1_XC_16( './pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.js";define("pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index"],{"28a5":function(e,t,n){n.r(t);var a=n("fc2c"),i=n("9051"),o=n("11c4"),l="mp"===i.e.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(a.detect)().env,c=l.IS_WEIXIN,r=l.IS_MINA,p="/pages/index/index",s={props:{username:{type:String,default:"\tgh_71365cb35ad5"},path:{type:String,default:p},premote:{type:Object,default:null}},data:function(){return{domId:"",isWeixin:c,isMiniprogram:r,jumpWzqMpViaLctTranferPage:o.a,enable:!1,deliveryLink:p}},watch:{premote:{immediate:!0,handler:function(e){if(e){var t,n,a,i,o=null!=e&&e.ad_list&&(null==e?void 0:e.ad_list.length)>0&&(null==e?void 0:e.ad_list[0])||{},l=null!=o&&o.component_param?JSON.parse(null==o?void 0:o.component_param):{},c=(null==l?void 0:l.component_content)||{};i={target_link_type:c.target_link_type||(null==o||null===(t=o.links)||void 0===t?void 0:t.target_link_type),target_link:c.target_link||(null==o||null===(n=o.links)||void 0===n?void 0:n.target_link),target_link_ext:c.target_link_ext||(null==o||null===(a=o.links)||void 0===a?void 0:a.target_link_ext)},this.enable=12===i.target_link_type,this.deliveryLink=i.target_link}}}},methods:{handleLctXcxJump:function(){Object(o.a)(this.deliveryLink)}},mounted:function(){var e=this;this.$nextTick((function(){var t=document.getElementById(e.domId);t&&t.addEventListener("launch",(function(t){e.$emit("launch")}))}))},created:function(){this.domId=Math.random().toString(36).substr(3,6)+(new Date).getTime()}},d=(n("fd73"),n("2877")),u=Object(d.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"7c46d1ac",null);t.default=u.exports},"7b13":function(e,t,n){},fd73:function(e,t,n){var a=n("7b13");n.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index-create-component",{"/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index-create-component":function(e,t,n){n("543d").createComponent(n("28a5"))}},[["/pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.js'});require("pages/asyncCom/st-act-premotes/src/components/delivery/WxLaunchWeappCom/index.js");$gwx1_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_17 || [];
function gz$gwx1_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'readyFlag']])
Z([3,'wrapper _div data-v-0978cdb8'])
Z([[2,'==='],[[7],[3,'popStatus']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'taskList']])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[7],[3,'nextTaskDesc']])
Z([[7],[3,'secBtnText']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_17=true;
var x=['./pages/asyncCom/st-act-task/components/task/donePop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_17_1()
var fWD=_v()
_(r,fWD)
if(_oz(z,0,e,s,gg)){fWD.wxVkey=1
var cXD=_n('view')
_rz(z,cXD,'class',1,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,2,e,s,gg)){hYD.wxVkey=1
var o2D=_v()
_(hYD,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_v()
_(e6D,o8D)
if(_oz(z,7,t5D,a4D,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
return e6D
}
o2D.wxXCkey=2
_2z(z,5,l3D,e,s,gg,o2D,'item','index','index')
}
else{hYD.wxVkey=2
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,8,e,s,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(cXD,c1D)
if(_oz(z,9,e,s,gg)){c1D.wxVkey=1
}
hYD.wxXCkey=1
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,cXD)
}
fWD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_17";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-task/components/task/donePop.wxml'] = [$gwx1_XC_17, './pages/asyncCom/st-act-task/components/task/donePop.wxml'];else __wxAppCode__['pages/asyncCom/st-act-task/components/task/donePop.wxml'] = $gwx1_XC_17( './pages/asyncCom/st-act-task/components/task/donePop.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-task/components/task/donePop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-task/components/task/donePop.js";define("pages/asyncCom/st-act-task/components/task/donePop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-task/components/task/donePop"],{"4ae6":function(e,t,n){},8626:function(e,t,n){var a=n("4ae6");n.n(a).a},"970f":function(e,t,n){n.r(t);var a=n("a34a"),r=n.n(a),o=n("784d"),c=n("ed09"),u=n("94f1"),s=n.n(u),i=n("a5e9"),l=n("9051"),f=n("fc2c");function p(e){return(p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function v(e,t,n,a,r,o,c){try{var u=e[o](c),s=u.value}catch(e){return void n(e)}u.done?t(s):Promise.resolve(s).then(a,r)}function d(e){return function(){var t=this,n=arguments;return new Promise((function(a,r){var o=e.apply(t,n);function c(e){v(o,a,r,c,u,"next",e)}function u(e){v(o,a,r,c,u,"throw",e)}c(void 0)}))}}function b(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,a)}return n}function m(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?b(Object(n),!0).forEach((function(t){k(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):b(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function k(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==p(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var a=n.call(e,t||"default");if("object"!==p(a))return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===p(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var y={inject:{stockBridge:{default:{}}},props:{config:{type:Object,default:function(){}}},setup:function(e,t){var n=t.emit,a=Object(c.getCurrentInstance)().proxy||Object(c.getCurrentInstance)(),u=Object(c.ref)(0),p=Object(c.ref)(0),v=Object(c.ref)(0),b=Object(c.ref)(2),k=Object(c.ref)("继续下个任务"),y=Object(c.ref)(""),g=Object(c.ref)("下个任务"),O=Object(c.ref)(0),j=Object(c.ref)([]),h=Object(c.ref)(!1),w=Object(c.ref)(!1),P=Object(c.ref)(!1),_=Object(c.ref)(!1),C=Object(c.ref)({}),E=Object(c.ref)(""),T=Object(c.ref)("新手"),S=Object(c.ref)(!1);"mp"===a.stockBridge.ENV?S.value=!0:S.value=Object(f.detect)().env.IS_LITE_MODE;var x="";function B(){P.value=!0,setTimeout((function(){h.value=!1,n("closeDonePop")}),340)}function D(){n("drawCash",{package_name:E.value})}function F(){return(F=d(r.a.mark((function t(){var n,a,i,l,f,d,P,S,B,D,F,I,J,L,A,N,q,M,V,$;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.config||{},l=null===(n=i.task_list)||void 0===n?void 0:n.filter((function(e){return"new"===e.package_name}))[0],f=null===(a=i.task_list)||void 0===a?void 0:a.filter((function(e){return"pro"===e.package_name}))[0],d=null==l?void 0:l.status,P=null==f?void 0:f.status,S=l.tasks.filter((function(e){return 1===e.status})),B=f.tasks.filter((function(e){return 1===e.status})),D=0,S.forEach((function(e){D=parseFloat(e.reward_desc.replace("元",""))+D})),F=0,B.forEach((function(e){F=parseFloat(e.reward_desc.replace("元",""))+F})),t.next=13,Object(o.b)();case 13:I=t.sent,!d||d&&B.length>0&&!P?d?(u.value=F.toFixed(2),v.value=B.length,p.value=5-B.length,b.value=3,E.value=f.package_name,N=f.tasks.filter((function(e){return 0===e.status}))[0],q=I.filter((function(e){return e.tid===N.tid}))[0],C.value=m(m(m({},q),N),{},{tasktype:"custom",actid:x}),g.value="下个任务：".concat(q.desc),k.value="继续下个任务",M=f.tasks,j.value=M.sort((function(e,t){return t.status-e.status}))):(u.value=D.toFixed(2),v.value=S.length,p.value=5-S.length,b.value=2,E.value=l.package_name,J=l.tasks.filter((function(e){return 0===e.status}))[0],L=I.filter((function(e){return e.tid===J.tid}))[0],C.value=m(m(m({},L),J),{},{tasktype:"custom",actid:x}),g.value="下个任务：".concat(L.desc),k.value="继续下个任务",A=l.tasks,j.value=A.sort((function(e,t){return t.status-e.status}))):(d||P)&&(O.value=1,d&&!P?(b.value=2,g.value="继续完成进阶任务，奖励3元红包",k.value="继续进阶任务",V=f.tasks.filter((function(e){return 0===e.status}))[0],$=I.filter((function(e){return e.tid===V.tid}))[0],C.value=m(m(m({},$),V),{},{tasktype:"custom",actid:x}),y.value=1===l.status?"直接提现":"",E.value=l.package_name):(b.value=3,g.value="",k.value=1===f.status?"提现红包":"",E.value=f.package_name,y.value="返回",T.value="进阶")),h.value=!0,setTimeout((function(){w.value=!0}),300),Object(c.nextTick)((function(){setTimeout((function(){var e=s.a.loadAnimation({container:document.getElementById("flower-lottie-2"),renderer:"svg",loop:!0,autoplay:!0,path:"https://st.gtimg.com/design/3b478092ce804a834d3996a25a34fc02.json"});e.addEventListener("complete",(function(){e.stop(),e.play()})),_.value=!0,e.play()}),1e3)}));case 18:case"end":return t.stop()}}),t)})))).apply(this,arguments)}return x="",function(){F.apply(this,arguments)}(),{popStatus:O,undoneTaskCount:p,doneTaskCount:v,canDrawCoin:b,firstBtnText:k,secBtnText:y,nextTaskDesc:g,curCoin:u,taskList:j,readyFlag:h,maskAppear:w,maskDisappear:P,close:B,showFlowerLottie:_,firstBtnClick:function(){var e,t;null!==(e=k.value)&&void 0!==e&&e.includes("继续")?(a.stockBridge.report("yy.custom_task.do_task.".concat(E.value,"_").concat(C.value.tid)),a.stockBridge.ENV===l.a.MP?a.stockBridge.busEmit("growth-custom-task-on",m(m({actid:x,tasktype:"custom"},C.value),{},{done:!1,visible:!0})):Object(i.a)(C.value)):null!==(t=k.value)&&void 0!==t&&t.includes("提现")&&D(),B()},secBtnClick:function(){var e;null!==(e=y.value)&&void 0!==e&&e.includes("提现")&&D(),B()},doneTaskType:T,lite:S}}},g=(n("8626"),n("2877")),O=Object(g.a)(y,(function(){this.$createElement;this._self._c}),[],!1,null,"0978cdb8",null);t.default=O.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-task/components/task/donePop-create-component",{"/pages/asyncCom/st-act-task/components/task/donePop-create-component":function(e,t,n){n("543d").createComponent(n("970f"))}},[["/pages/asyncCom/st-act-task/components/task/donePop-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-task/components/task/donePop.js'});require("pages/asyncCom/st-act-task/components/task/donePop.js");$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'yy-task']],[1,'_div']],[1,'data-v-0a46ecd0']],[[2,'?:'],[[7],[3,'isMina']],[1,'is-minapp'],[1,'']]],[[2,'?:'],[[7],[3,'isPCMina']],[1,'is-pcmina'],[1,'']]],[[2,'?:'],[[2,'==='],[[7],[3,'appName']],[1,'wzq']],[1,'wzq-app'],[1,'']]]])
Z([[2,'&&'],[[7],[3,'countdown']],[[6],[[7],[3,'countdown']],[3,'visible']]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[3])
Z([3,'yy-task-count-down data-v-0a46ecd0'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^clik']],[[4],[[5],[[4],[[5],[1,'handleCountdownClik']]]]]]]],[[4],[[5],[[5],[1,'^timeend']],[[4],[[5],[[4],[[5],[1,'handelCountdownTimeout']]]]]]]]])
Z([[6],[[7],[3,'countdown']],[3,'duration']])
Z([[6],[[7],[3,'countdown']],[3,'logo']])
Z([[6],[[7],[3,'countdown']],[3,'paused']])
Z([3,'augmented'])
Z([3,'5b6e39bd-1'])
Z([[4],[[5],[[5],[1,'default']],[1,'slot-sub-text']]])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[2,'&&'],[[7],[3,'bubble']],[[6],[[7],[3,'bubble']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z([3,'yy-task-bubble data-v-0a46ecd0'])
Z([[7],[3,'bubble']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleBubbleClose']]]]]]]]])
Z([3,'5b6e39bd-2'])
Z([[4],[[5],[1,'yy-bubble-text']]])
Z([[2,'&&'],[[7],[3,'newbubble']],[[6],[[7],[3,'newbubble']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z(z[3])
Z([3,'yy-task-newbubble data-v-0a46ecd0'])
Z([[7],[3,'newbubble']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^hideNewbubble']],[[4],[[5],[[4],[[5],[1,'hideNewbubble']]]]]]]],[[4],[[5],[[5],[1,'^taskRealShow']],[[4],[[5],[[4],[[5],[1,'taskRealShow']]]]]]]]])
Z([3,'5b6e39bd-3'])
Z([[2,'&&'],[[7],[3,'guide']],[[6],[[7],[3,'guide']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z([[4],[[5],[[5],[[5],[1,'yy-task-guide']],[1,'data-v-0a46ecd0']],[[6],[[7],[3,'guide']],[3,'guideid']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeend']],[[4],[[5],[[4],[[5],[1,'handleGuideTimeout']]]]]]]]])
Z([[6],[[7],[3,'guide']],[3,'duration']])
Z([3,'5b6e39bd-4'])
Z([[4],[[5],[1,'default']]])
Z([[2,'&&'],[[7],[3,'newguide']],[[6],[[7],[3,'newguide']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z(z[3])
Z([3,'yy-task-newguide data-v-0a46ecd0'])
Z([[7],[3,'newguide']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^taskRealShow']],[[4],[[5],[[4],[[5],[1,'taskRealShow']]]]]]]],[[4],[[5],[[5],[1,'^hideNewguide']],[[4],[[5],[[4],[[5],[1,'hideNewguide']]]]]]]]])
Z([3,'5b6e39bd-5'])
Z([[2,'&&'],[[7],[3,'donepop']],[[6],[[7],[3,'donepop']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z(z[3])
Z([3,'data-v-0a46ecd0'])
Z([[7],[3,'donepop']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeDonePop']],[[4],[[5],[[4],[[5],[1,'handleDonepopClose']]]]]]]],[[4],[[5],[[5],[1,'^drawCash']],[[4],[[5],[[4],[[5],[1,'customDrawCash']]]]]]]]])
Z([3,'5b6e39bd-6'])
Z([[2,'&&'],[[7],[3,'snackbar']],[[6],[[7],[3,'snackbar']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[6],[[6],[[7],[3,'snackbar']],[3,'button']],[3,'text']])
Z([3,'yy-task-snackbar data-v-0a46ecd0'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleSnackbarClose']]]]]]]],[[4],[[5],[[5],[1,'^clik']],[[4],[[5],[[4],[[5],[1,'handleSnackbarClik']]]]]]]]])
Z([[6],[[7],[3,'snackbar']],[3,'hideBtn']])
Z([[6],[[7],[3,'snackbar']],[3,'logo']])
Z([3,'5b6e39bd-7'])
Z([[4],[[5],[[5],[1,'default']],[1,'yy-snackbar-btn-text']]])
Z([[6],[[7],[3,'snackbar']],[3,'text']])
Z([3,'snackbar-html _div data-v-0a46ecd0'])
Z([3,'yy-snackbar-text'])
Z(z[65])
Z([[2,'&&'],[[7],[3,'banner']],[[6],[[7],[3,'banner']],[3,'visible']]])
Z(z[2])
Z(z[3])
Z([3,'yy-task-banner data-v-0a46ecd0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'closeBanner']]]]]]]]])
Z([1,true])
Z([3,'5b6e39bd-8'])
Z(z[37])
Z([[6],[[7],[3,'banner']],[3,'text']])
Z(z[66])
Z(z[67])
Z(z[77])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./pages/asyncCom/st-act-task/components/task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
var o0D=_n('view')
_rz(z,o0D,'class',0,e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,1,e,s,gg)){fAE.wxVkey=1
var tIE=_mz(z,'count-down',['bind:__l',2,'bind:clik',1,'bind:timeend',2,'class',3,'data-event-opts',4,'duration',5,'logo',6,'paused',7,'scopedSlotsCompiler',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,13,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
_(fAE,tIE)
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,14,e,s,gg)){cBE.wxVkey=1
var bKE=_mz(z,'bubble',['bind:__l',15,'bind:close',1,'class',2,'config',3,'data-event-opts',4,'vueId',5,'vueSlots',6],[],e,s,gg)
_(cBE,bKE)
}
var hCE=_v()
_(o0D,hCE)
if(_oz(z,22,e,s,gg)){hCE.wxVkey=1
var oLE=_mz(z,'new-bubble',['bind:__l',23,'bind:hideNewbubble',1,'bind:taskRealShow',2,'class',3,'config',4,'data-event-opts',5,'vueId',6],[],e,s,gg)
_(hCE,oLE)
}
var oDE=_v()
_(o0D,oDE)
if(_oz(z,30,e,s,gg)){oDE.wxVkey=1
var xME=_mz(z,'guide',['bind:__l',31,'bind:timeend',1,'class',2,'data-event-opts',3,'duration',4,'vueId',5,'vueSlots',6],[],e,s,gg)
_(oDE,xME)
}
var cEE=_v()
_(o0D,cEE)
if(_oz(z,38,e,s,gg)){cEE.wxVkey=1
var oNE=_mz(z,'new-guide',['bind:__l',39,'bind:hideNewguide',1,'bind:taskRealShow',2,'class',3,'config',4,'data-event-opts',5,'vueId',6],[],e,s,gg)
_(cEE,oNE)
}
var oFE=_v()
_(o0D,oFE)
if(_oz(z,46,e,s,gg)){oFE.wxVkey=1
var fOE=_mz(z,'done-pop',['bind:__l',47,'bind:closeDonePop',1,'bind:drawCash',2,'class',3,'config',4,'data-event-opts',5,'vueId',6],[],e,s,gg)
_(oFE,fOE)
}
var lGE=_v()
_(o0D,lGE)
if(_oz(z,54,e,s,gg)){lGE.wxVkey=1
var cPE=_mz(z,'snackbar',['bind:__l',55,'bind:clik',1,'bind:close',2,'btnText',3,'class',4,'data-event-opts',5,'hideBtn',6,'logo',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,65,e,s,gg)){hQE.wxVkey=1
var oRE=_mz(z,'view',['class',66,'slot',1],[],e,s,gg)
var cSE=_n('rich-text')
_rz(z,cSE,'nodes',68,e,s,gg)
_(oRE,cSE)
_(hQE,oRE)
}
hQE.wxXCkey=1
hQE.wxXCkey=3
_(lGE,cPE)
}
var aHE=_v()
_(o0D,aHE)
if(_oz(z,69,e,s,gg)){aHE.wxVkey=1
var oTE=_mz(z,'snackbar',['bind:__l',70,'bind:close',1,'class',2,'data-event-opts',3,'hideBtn',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,77,e,s,gg)){lUE.wxVkey=1
var aVE=_mz(z,'view',['class',78,'slot',1],[],e,s,gg)
var tWE=_n('rich-text')
_rz(z,tWE,'nodes',80,e,s,gg)
_(aVE,tWE)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
_(aHE,oTE)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
hCE.wxXCkey=1
hCE.wxXCkey=3
oDE.wxXCkey=1
oDE.wxXCkey=3
cEE.wxXCkey=1
cEE.wxXCkey=3
oFE.wxXCkey=1
oFE.wxXCkey=3
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
_(r,o0D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-task/components/task/index.wxml'] = [$gwx1_XC_18, './pages/asyncCom/st-act-task/components/task/index.wxml'];else __wxAppCode__['pages/asyncCom/st-act-task/components/task/index.wxml'] = $gwx1_XC_18( './pages/asyncCom/st-act-task/components/task/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-task/components/task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-task/components/task/index.js";define("pages/asyncCom/st-act-task/components/task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Objectentries"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-task/components/task/index"],{5047:function(t,e,n){var r=n("9edf");n.n(r).a},5292:function(t,e,n){n.r(e);var r=n("a34a"),a=n.n(r),i=n("14f3"),o=n("e334"),s=n("7935"),u=n("7a76"),c=n("784d"),d=n("4fd0"),l=n("c73c"),b=n.n(l),p=(n("fc2c"),n("5f03")),h=n("9051"),f=n("5684");function k(t){return(k="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function v(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var n=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=n){var r,a,i,o,s=[],u=!0,c=!1;try{if(i=(n=n.call(t)).next,0===e){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=i.call(n)).done)&&(s.push(r.value),s.length!==e);u=!0);}catch(t){c=!0,a=t}finally{try{if(!u&&null!=n.return&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw a}}return s}}(t,e)||m(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function m(t,e){if(t){if("string"==typeof t)return g(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return g(t,e)}}function g(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function w(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function y(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?w(Object(n),!0).forEach((function(e){x(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):w(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function x(t,e,n){return(e=function(t){var e=function(t,e){if("object"!==k(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var r=n.call(t,e||"default");if("object"!==k(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===k(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function T(t,e,n,r,a,i,o){try{var s=t[i](o),u=s.value}catch(t){return void n(t)}s.done?e(u):Promise.resolve(u).then(r,a)}function _(t){return function(){var e=this,n=arguments;return new Promise((function(r,a){var i=t.apply(e,n);function o(t){T(i,r,a,o,s,"next",t)}function s(t){T(i,r,a,o,s,"throw",t)}o(void 0)}))}}var S=b()().env.IS_PCWEIXIN,C="mp"===h.e.ENV?{IS_MINA:!0}:b()().env.IS_MINA,O="mp"===h.e.ENV?"mp":"wx",B=["add_stock","add_post","add_comment","like_post","follow_user","open_service","browse_page","guess_change"],P={components:{CountDown:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/count-down/index").then(function(){return resolve(n("102b"))}.bind(null,n)).catch(n.oe)},Guide:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/guide/index").then(function(){return resolve(n("03dc"))}.bind(null,n)).catch(n.oe)},Bubble:function(){n.e("/pages/asyncCom/stockfe-act-ui/mp/bubble/index").then(function(){return resolve(n("fdbe"))}.bind(null,n)).catch(n.oe)},Snackbar:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/snackbar/index").then(function(){return resolve(n("85b10"))}.bind(null,n)).catch(n.oe)},NewBubble:function(){Promise.all([n.e("common/vendor"),n.e("/pages/asyncCom/st-act-task/components/task/newBubble")]).then(function(){return resolve(n("78b0"))}.bind(null,n)).catch(n.oe)},NewGuide:function(){n.e("/pages/asyncCom/st-act-task/components/task/newGuide").then(function(){return resolve(n("eb94"))}.bind(null,n)).catch(n.oe)},DonePop:function(){Promise.all([n.e("/pages/asyncCom/st-act-task/common/vendor"),n.e("common/vendor"),n.e("/pages/asyncCom/st-act-task/components/task/donePop")]).then(function(){return resolve(n("970f"))}.bind(null,n)).catch(n.oe)}},inject:{stockBridge:{default:function(){}}},props:{task:{type:Object,default:function(){}},judgePath:{type:Boolean,default:!1}},data:function(){return{mpTask:"",taskAward:null,countdown:{},snackbar:{},guide:{},newguide:{},toast:{},bubble:{},newbubble:{},donepop:{},isMina:C,isPCMina:C&&S,banner:{},appName:""}},options:{styleIsolation:"shared"},computed:{curTask:function(){return this.mpTask}},watch:{curTask:{immediate:!0,deep:!0,handler:function(t){var e=this;return _(a.a.mark((function n(){var r,i;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t){n.next=2;break}return n.abrupt("return");case 2:return e.initPath(),n.next=5,e.loadConfs();case 5:e.options=e.getOption(),e.hideNewbubble(),e.act_plan&&e.updateOption(),null!==(r=e.curTask)&&void 0!==r&&r.actid&&(e.uiConf=o.a[e.curTask.actid]||o.a.default),e.options?(i=e.options.delay,e.done=!1,e.updateRender(i)):e.hide();case 10:case"end":return n.stop()}}),n)})))()}}},created:function(){this.options={},this.uiConf={},this.done=!1,this.renderTimer=null,this.snackbarTimer=null,this.timeout=null,this.loadedConfs=!1,this.taskOptionsArr=null,this.allConfs=i.a,this.fristRender=!0,this.act_plan=""},mounted:function(){var t=this;return _(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.initPath(),t.initParams(),e.next=4,t.loadConfs();case 4:setTimeout((function(){t.initShareConfig()}),800),t.stockBridge.busOn("growth-user.behavior.union",t.userBehaviorDone);case 6:case"end":return e.stop()}}),e)})))()},destroyed:function(){this.stockBridge.busOff("growth-user.behavior.union")},methods:{customDrawCash:function(t){var e=this;return _(a.a.mark((function n(){var r,i,o;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return r="",i="",n.next=4,Object(c.a)(t);case 4:0===(o=n.sent).retcode?(r="提现成功",i="".concat(o.reward_desc,"现金将在24小时内发放到微信零钱"),e.stockBridge.busEmit("growth-task-ball.update.homedata",t.package_name)):(r="提现失败",i=o.retmsg),e.stockBridge.modal({title:r,content:i,confirmText:"我知道了",showCancel:!1});case 7:case"end":return n.stop()}}),n)})))()},userBehaviorDone:function(t){var e=this;return _(a.a.mark((function n(){var r,i,o,s,u,d,l,b,p,h,f,k,v,m,g,w,y,x,T,_,S,C,O,P,D,E,j,A,N,I,q,R,$;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t){n.next=2;break}return n.abrupt("return");case 2:i=t.type,o=t.event,s=t.state,u=t.paused,d=t.data,t.event_tid,n.t0=i,n.next="show"===n.t0?6:"click"===n.t0?13:"share"===n.t0?56:"browse"===n.t0?78:"info"===n.t0?107:"http"===n.t0?109:125;break;case 6:return e.countdown={},e.snackbar={},e.guide={},e.bubble={},e.initPath(),e.initParams(),n.abrupt("break",125);case 13:if(e.options){n.next=15;break}return n.abrupt("return");case 15:if(null===(r=e.options)||void 0===r||!r.showpop){n.next=37;break}if(!e.options||o!==e.options.event){n.next=35;break}if(n.prev=17,!e.done){n.next=20;break}return n.abrupt("return");case 20:return n.next=22,Object(c.e)({tid:null===(l=e.curTask)||void 0===l?void 0:l.tid,id:null===(b=e.curTask)||void 0===b?void 0:b.id});case 22:k=n.sent,e.hide(),e.stockBridge.report("yy.custom_task.task_done.".concat(null===(p=e.curTask)||void 0===p?void 0:p.tid)),e.stockBridge.busEmit("growth-task-ball.update.homedata",JSON.parse(JSON.stringify(k))),e.done=!0,e.stockBridge.busEmit("growth-custom-task-on",{}),(!(null!==(h=e.options)&&void 0!==h&&h.subscribe)||null!==(f=e.options)&&void 0!==f&&f.subscribe&&k.subscribe_status)&&e.showDonePop(k),n.next=35;break;case 31:n.prev=31,n.t1=n.catch(17),e.stockBridge.busEmit("growth-yy.task.error",n.t1),e.hide();case 35:n.next=55;break;case 37:if("watch_vedio"!==o){n.next=41;break}e.countdown.paused=u,n.next=55;break;case 41:if(!B.includes(o)){n.next=55;break}if(!e.options||o!==e.options.event){n.next=55;break}return n.prev=43,n.next=46,e.taskDone(e.curTask);case 46:v=n.sent,e.hide(),e.$nextTick((function(){e.showSnackbar(v)})),n.next=55;break;case 51:n.prev=51,n.t2=n.catch(43),e.stockBridge.busEmit("growth-yy.task.error",n.t2),e.hide();case 55:return n.abrupt("break",125);case 56:if(m=e.curTask.tid,!((g=e.allConfs[m])&&"share"===g.type&&g.target&&g.target.includes(e.path))){n.next=77;break}if(n.prev=59,x=null,!e.checkDirectAward()){n.next=67;break}return n.next=64,e.taskDone(e.curTask);case 64:x=n.sent,n.next=68;break;case 67:x={};case 68:e.hide(),e.act_plan&&e.closeBanner("taskSuccess"),null!==(w=g[e.path])&&void 0!==w&&w.snackbar&&e.showSnackbar(x),null!==(y=g[e.path])&&void 0!==y&&y.newguide&&e.showNewGuide(null===(T=g[e.path])||void 0===T?void 0:T.newguide),n.next=77;break;case 74:n.prev=74,n.t3=n.catch(59),e.stockBridge.busEmit("growth-yy.task.error",n.t3);case 77:return n.abrupt("break",125);case 78:if("timeend"!==o){n.next=106;break}if(n.prev=79,null===(_=e.options)||void 0===_||!_.showpop){n.next=94;break}if(!e.done){n.next=83;break}return n.abrupt("return");case 83:return n.next=85,Object(c.e)({tid:null===(S=e.curTask)||void 0===S?void 0:S.tid,id:null===(C=e.curTask)||void 0===C?void 0:C.id});case 85:E=n.sent,e.hide(),e.stockBridge.report("yy.custom_task.task_done.".concat(null===(O=e.curTask)||void 0===O?void 0:O.tid)),e.stockBridge.busEmit("growth-task-ball.update.homedata",JSON.parse(JSON.stringify(E))),e.done=!0,e.stockBridge.busEmit("growth-custom-task-on",{}),(!(null!==(P=e.options)&&void 0!==P&&P.subscribe)||null!==(D=e.options)&&void 0!==D&&D.subscribe&&E.subscribe_status)&&e.showDonePop(E),n.next=101;break;case 94:return n.next=96,e.taskDone(e.curTask);case 96:A=n.sent,e.taskAward=A.reward_desc||"",N=e.curTask.tid,(I=e.allConfs[N])&&I[e.path]&&null!==(j=I[e.path])&&void 0!==j&&j.toast_text&&(e.guide={text:null===(q=I[e.path])||void 0===q?void 0:q.toast_text,duration:3,visible:!0,guideid:"guide--".concat(N)},e.hideCountdown());case 101:n.next=106;break;case 103:n.prev=103,n.t4=n.catch(79),e.stockBridge.busEmit("growth-yy.task.error",n.t4);case 106:return n.abrupt("break",125);case 107:return"add_stock"===o&&e.options&&(e.options.invalid=s),n.abrupt("break",125);case 109:if(e.options){n.next=111;break}return n.abrupt("return");case 111:if(!(R=e.options.fn)||"function"!=typeof R||!R(d)){n.next=124;break}return n.prev=113,n.next=116,e.taskDone(e.curTask);case 116:$=n.sent,e.hide(),e.$nextTick((function(){e.showSnackbar($)})),n.next=124;break;case 121:n.prev=121,n.t5=n.catch(113),e.stockBridge.busEmit("growth-yy.task.error",n.t5);case 124:return n.abrupt("break",125);case 125:case"end":return n.stop()}}),n,null,[[17,31],[43,51],[59,74],[79,103],[113,121]])})))()},showDonePop:function(t){var e=this;return _(a.a.mark((function n(){return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:try{e.curTask.tid===d.a.CUSTOM_NEW_ADDREMAIND&&0===t.subscribe_status||e.$nextTick((function(){e.stockBridge.busEmit("growth-task-ball-taskdonePopStatus",!0),e.donepop=y(y({},t),{},{visible:!0})}))}catch(t){e.stockBridge.busEmit("growth-yy.task.error",t),e.hide()}case 1:case"end":return n.stop()}}),n)})))()},taskRealShow:function(){var t,e=this.stockBridge.getSession("growth-custom-task")||{};e&&"custom"===e.tasktype&&(null==e?void 0:e.tid)==(null===(t=this.curTask)||void 0===t?void 0:t.tid)&&(e.target.push(this.path),this.stockBridge.setSession("growth-custom-task",y(y({},e),{},{target:e.target})))},initPath:function(){var t=getCurrentPages(),e=t[t.length-1]||{};this.path=e.route},initParams:function(){this.appName=getApp().globalData.APPNAME;var t=getCurrentPages(),e=t[t.length-1]||{},n=e.options||{},r=n.act_actid,a=n.act_id,i=n.act_tid,o=n.act_url;r&&i?(this.mpTask={actid:r,tid:i,id:a,url:o,done:!1,visible:!0},getApp().globalData.taskConfig=this.mpTask):this.mpTask=getApp().globalData.taskConfig||"";var u=e.options||{},c=u.share_code,d=u.share_type;if(c&&d&&d.includes("task_")){("wzq"===this.appName||!["pages/newsCon/newsDetail/main","pages/quote/quote","pages/quote/quote_zs"].includes(this.path))&&s.a.glanceRecord(e.options);var l=d.split("_");this.stockBridge.report("yy.activity.share_task_brow",{actid:l&&l[2],tid:l&&l[1]})}},initShareConfig:function(){var t,e,n,r=null===(t=this.curTask)||void 0===t?void 0:t.tid,a=this.allConfs[r];a&&a[this.path]&&null!==(e=a[this.path])&&void 0!==e&&e.share_title&&null!==(n=a[this.path])&&void 0!==n&&n.immediate&&this.stockBridge.busEmit("growth-yy.task.shareConfig",a[this.path])},loadConfs:function(){var t=this;return _(a.a.mark((function e(){var n,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.loadedConfs&&Promise.resolve(),e.next=3,f.default.get({appid:"act",schemaid:"yy_tasks",filter:encodeURIComponent("platform='".concat(O,"'")),size:"total"});case 3:n=e.sent,r={};try{n.data.forEach((function(e){var n=JSON.parse(e.confs);if(e.shell){if(e.shell){var a="mp"!==t.stockBridge.ENV&&b()().env.IS_LITE_MODE;(a&&"wzqlight"===e.shell||!a&&"stock"===e.shell)&&(r[+e.task_id]=n)}}else r[+e.task_id]=n})),t.allConfs=r}catch(e){t.allConfs=i.a}t.loadedConfs=!0;case 7:case"end":return e.stop()}}),e)})))()},checkDirectAward:function(){return!1!==this.options.immediate},queryRemind:function(){var t=this;return _(a.a.mark((function e(){var n,r,i,o,s;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=null===(n=t.$route)||void 0===n?void 0:n.query,i=r.market,o=r.scode,e.next=3,Object(c.c)({market:i,scode:o});case 3:return s=e.sent,e.abrupt("return",s);case 5:case"end":return e.stop()}}),e)})))()},render:function(){var t=this;return _(a.a.mark((function e(){var n,r,i,o,u,l,b,p,h,f,k,v,m,g,w,x,T,S,C,O,B,P,D,E,j,A,N,I,q,R,$,M,J,G;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.curTask||!t.curTask.done){e.next=2;break}return e.abrupt("return");case 2:if(r=t.options,i=r.type,o=r.duration,u=r.selector,l=r.invalid,b=r.paused,p=r.direction,h=r.linkService,r.fixed,f=r.bubbleid,k=t.uiConf,v=k.logo,m=k.countdown,g=k.bubble,w=g.closable,x=g.duration,T=k.guide,S=0,C="",O=t.stockBridge.getSession("growth-custom-task")||{},"custom"!==(null===(n=t.curTask)||void 0===n?void 0:n.tasktype)){e.next=34;break}return e.next=10,Object(c.d)();case 10:if(1===(B=e.sent).status){e.next=15;break}S=1,e.next=32;break;case 15:if(E=null===(P=B.task_list[0])||void 0===P?void 0:P.tasks,j=null===(D=B.task_list[1])||void 0===D?void 0:D.tasks,A=E.concat(j),S=null==A?void 0:A.filter((function(e){return e.tid===+t.curTask.tid}))[0].status){e.next=32;break}if(!("custom"===O.tasktype&&(null==O?void 0:O.tid)===(null===(N=t.curTask)||void 0===N?void 0:N.tid)&&(null==O||null===(I=O.target)||void 0===I?void 0:I.indexOf(t.path))>=0)){e.next=24;break}S=1,e.next=32;break;case 24:if(t.curTask.tid!==d.a.CUSTOM_NEW_ADDREMAIND){e.next=31;break}if("/quote/detail"!==t.path){e.next=29;break}return e.next=28,t.queryRemind();case 28:S=e.sent;case 29:e.next=32;break;case 31:t.curTask.tid===d.a.CUSTOM_PRO_ADDPLATE&&"/quote/detail"===t.path&&(S="p"===(null===(q=t.$route.query)||void 0===q?void 0:q.market)?0:1);case 32:e.next=40;break;case 34:return e.next=36,s.a.isTaskDone(t.curTask);case 36:R=e.sent,$=R.done,M=R.reward_desc,S=$,C=M;case 40:J=t.options.text,t.options.bubbleTarget,t.hide(i),J=t.makeText(J,{invalid:l,rewardDesc:C}),1!=+S&&setTimeout(_(a.a.mark((function e(){var n,r,c,d,l,k,g,_,S,C,O,B,P,D;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("custom"!==t.curTask.tasktype){e.next=20;break}if(null===(r=t.options)||void 0===r||!r.scroll){e.next=19;break}if("/discover/index"!==t.path&&"/market/index"!==t.path){e.next=13;break}d=document.querySelector(null===(c=t.options)||void 0===c?void 0:c.scroll),l=document.querySelector(".st-pull-refresh"),k=d.getBoundingClientRect(),g=l.getBoundingClientRect(),_="/discover/index"===t.path?".container":".market-container",document.querySelector(_).scrollTo({top:k.top-g.top,behavior:"smooth"}),e.next=17;break;case 13:if(C=document.querySelector(null===(S=t.options)||void 0===S?void 0:S.scroll)){e.next=16;break}return e.abrupt("return");case 16:C.scrollIntoView({behavior:"smooth",block:"start"});case 17:e.next=20;break;case 19:("/market/index"===t.path||"/discover/index"===t.path)&&(O="/discover/index"===t.path?".container":".market-container",(B=document.querySelector(O))&&B.scrollTo({top:0,behavior:"smooth"}));case 20:t.options.resetData&&(getApp().globalData.taskConfig=y(y({},t.mpTask),{},{done:!0})),e.t0=i,e.next="guide"===e.t0?24:"newguide"===e.t0?26:"bubble"===e.t0?29:"newbubble"===e.t0?37:"countdown"===e.t0?43:"banner"===e.t0?45:50;break;case 24:return t.guide={text:J,logo:v,duration:T.duration,visible:!0},e.abrupt("break",52);case 26:return t.newguide=y(y({},t.options),{},{visible:!0}),h&&t.updateShareLink(),e.abrupt("break",52);case 29:if(t.bubble={selector:u,text:J,logo:v,fixed:!0,direction:p,allowClose:w,closable:w,bubbleid:f||"yy-bubble-task".concat(t.curTask.tid),visible:!0,duration:x},!h){e.next=36;break}return e.next=33,s.a.getShareCode(t.curTask);case 33:P=e.sent,D=P.share_code,t.stockBridge.busEmit("growth-yy.task.update_share_link",{type:"update_share_link",scode:D,taskid:t.curTask.tid,actid:t.curTask.actid,taskType:"task"});case 36:return e.abrupt("break",52);case 37:if(h&&t.updateShareLink(),null===(n=t.options)||void 0===n||!n.priority){e.next=41;break}return setTimeout((function(){t.newbubble=y(y({},t.options),{},{visible:!0})}),t.options.needwait?t.options.needwait:0),e.abrupt("break",52);case 41:return t.newbubble=y(y({},t.options),{},{visible:!0}),e.abrupt("break",52);case 43:return t.countdown={duration:o||8,text:J,paused:b,logo:m.logo,visible:!0},e.abrupt("break",52);case 45:return t.banner={text:J,duration:o,visible:!0},h&&t.updateShareLink(),t.infobannerTimer&&clearTimeout(t.infobannerTimer),t.infobannerTimer=setTimeout((function(){t.hideBanner(),t.closeBanner()}),1e3*o||0),e.abrupt("break",52);case 50:return t.hide(),e.abrupt("break",52);case 52:case"end":return e.stop()}}),e)}))),null!==(G=t.options)&&void 0!==G&&G.scroll?1e3:0);case 45:case"end":return e.stop()}}),e)})))()},findFirstVisibleElement:function(t){var e,n=function(t,e){var n="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!n){if(Array.isArray(t)||(n=m(t))||e&&t&&"number"==typeof t.length){n&&(t=n);var r=0,a=function(){};return{s:a,n:function(){return r>=t.length?{done:!0}:{done:!1,value:t[r++]}},e:function(t){throw t},f:a}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,o=!0,s=!1;return{s:function(){n=n.call(t)},n:function(){var t=n.next();return o=t.done,t},e:function(t){s=!0,i=t},f:function(){try{!o&&null!=n.return&&n.return()}finally{if(s)throw i}}}}(t);try{for(n.s();!(e=n.n()).done;){var r=e.value,a=r.getBoundingClientRect();if(a.x>=0&&a.width>0)return r}}catch(t){n.e(t)}finally{n.f()}return null},taskDone:function(t){var e=this;return _(a.a.mark((function n(){var r,i,o,u,c;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(r=t.actid,i=t.tid,o=t.id,i&&r){n.next=3;break}return n.abrupt("return");case 3:if(!e.done){n.next=5;break}return n.abrupt("return");case 5:return n.next=7,s.a.getTicket({actid:r});case 7:return u=n.sent,c=u.task_ticket,n.abrupt("return",s.a.doTask({actid:r,tid:i,id:o,task_ticket:c}).then((function(t){var n=t.retcode,r=t.retmsg;return 0!=+n?Promise.reject({retmsg:r,retcode:n}):(e.done=!0,t)})));case 10:case"end":return n.stop()}}),n)})))()},makeText:function(t,e){e.invalid;var n=e.rewardDesc,r=void 0===n?"奖励":n;return t.replace("${rewardDesc}",r)},jumptoAimpage:function(t,e){"mp"!==this.stockBridge.ENV&&b()().env.IS_LITE_MODE,p.a.routeTo({name:e[t].routename}),this.$emit("clearJudgePath")},getOption:function(){var t=this.allConfs[+this.curTask.tid];if(!t)return null;if(this.judgePath){for(var e="",n=0,r=Object.entries(t);n<r.length;n++){var a=v(r[n],2),i=a[0];1===a[1].pageorder&&(e=i)}if(this.$emit("clearJudgePath"),e&&e!==this.path)return this.jumptoAimpage(e,t),null}return t[this.path]},handleCountdownClik:function(){this.curTask.url&&this.locationTo()},textFormat:function(t,e){try{var n=t.text;/^\//.test(e)&&(null==n?void 0:n.indexOf("return"))>=0&&(t.text=new Function("obj",t.text))}catch(e){t.text="得奖励"}},updateRender:function(t){var e=this;this.renderTimer&&(clearTimeout(this.renderTimer),this.renderTimer=null),this.renderTimer=setTimeout((function(){e.render(),e.stockBridge.report("yy.activity.task_brow",{actid:e.curTask.actid,tid:e.curTask.tid,id:e.curTask.id})}),1e3*t||0)},updateOption:function(){this.taskOptionsArr=this.options[this.act_plan]||[],this.fristRender||(this.taskOptionsArr=this.taskOptionsArr.filter((function(t){return!t.once}))),this.fristRender=!1;var t=this.taskOptionsArr.shift();t&&(this.options=t)},handelCountdownTimeout:function(){this.stockBridge.busEmit("growth-user.behavior.union",{type:"browse",event:"timeend"})},handleBubbleClose:function(){this.hideBubble()},handleToastTimeout:function(){this.hideToast()},handleGuideTimeout:function(){this.hideGuide()},handleSnackbarClose:function(){this.hideSnackbar()},handleDonepopClose:function(){this.stockBridge.busEmit("growth-task-ball-taskdonePopStatus",!1),this.hideDonepop()},handleSnackbarClik:function(){this.curTask.url?this.locationTo():this.hideSnackbar()},locationTo:function(){wx.navigateTo({url:decodeURIComponent(this.curTask.url)})},showNewGuide:function(t){this.newguide=y(y({},t),{},{visible:!0})},showSnackbar:function(t){var e=this;if(t){var n=this.options,r=n.snackbar,a=n.logo,i=n.invalid,o=this.uiConf.snackbar,s=null!=r&&r.text?r.text:o.text,u=t.reward_desc;this.snackbar={logo:a||this.uiConf.logo,hideBtn:(null==r?void 0:r.hideBtn)||!1,button:o.button||(null==r?void 0:r.button),text:this.makeText(s,{invalid:i,rewardDesc:u}),visible:!0},this.snackbarTimer&&clearTimeout(this.snackbarTimer),this.snackbarTimer=setTimeout((function(){e.hideSnackbar()}),1e3*((null==r?void 0:r.duration)||o.duration)||0)}},hide:function(t){var e=this;["countdown","toast","guide","bubble","snackbar","banner","newbubble"].forEach((function(n){(!t||n!==t)&&e["hide".concat(n.replace(/^\S/,(function(t){return t.toUpperCase()})))]()}))},hideSnackbar:function(){this.snackbar.visible=!1},hideDonepop:function(){this.donepop.visible=!1},hideCountdown:function(){this.countdown.visible=!1},hideToast:function(){this.toast.visible=!1},hideGuide:function(){this.guide.visible=!1},hideBubble:function(){this.bubble.visible=!1},hideNewbubble:function(){this.newbubble.visible=!1},hideNewguide:function(){this.newguide.visible=!1},hideBanner:function(){this.banner.visible=!1},closeBanner:function(t){this.infobannerTimer&&clearTimeout(this.infobannerTimer),this.taskOptionsArr.length&&(this.options=this.taskOptionsArr.shift(),"taskSuccess"!==t&&this.updateRender(this.options.delay)),this.hideBanner()},updateShareLink:function(){var t=this;return _(a.a.mark((function e(){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(u.a)(t.curTask);case 2:n=e.sent,t.stockBridge.busEmit("growth-yy.task.update_share_link",y(y({},t.options),{},{lnkUpdateService:n,type:"update_share_link",path:t.path,taskid:t.curTask.tid,actid:t.curTask.actid,taskType:"task"}));case 4:case"end":return e.stop()}}),e)})))()}}},D=(n("5047"),n("2877")),E=Object(D.a)(P,(function(){var t=this,e=(t.$createElement,t._self._c,t.$hasScopedSlotsParams("5b6e39bd-1")),n=e&&!t.taskAward?t.$getScopedSlotsParams("5b6e39bd-1","slot-text"):null;t.$mp.data=Object.assign({},{$root:{m0:e,m1:n}})}),[],!1,null,"0a46ecd0",null);e.default=E.exports},"9edf":function(t,e,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-task/components/task/index-create-component",{"/pages/asyncCom/st-act-task/components/task/index-create-component":function(t,e,n){n("543d").createComponent(n("5292"))}},[["/pages/asyncCom/st-act-task/components/task/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-task/components/task/index.js'});require("pages/asyncCom/st-act-task/components/task/index.js");$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coin-task-bubble _div data-v-137445b2'])
Z([[7],[3,'bubbleStyle']])
Z([[2,'==='],[[6],[[7],[3,'config']],[3,'bubblelocal']],[1,'down']])
Z([[2,'==='],[[6],[[7],[3,'config']],[3,'bubblelocal']],[1,'up']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./pages/asyncCom/st-act-task/components/task/newBubble.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var bYE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,2,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,3,e,s,gg)){x1E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
_(r,bYE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-task/components/task/newBubble.wxml'] = [$gwx1_XC_19, './pages/asyncCom/st-act-task/components/task/newBubble.wxml'];else __wxAppCode__['pages/asyncCom/st-act-task/components/task/newBubble.wxml'] = $gwx1_XC_19( './pages/asyncCom/st-act-task/components/task/newBubble.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-task/components/task/newBubble";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-task/components/task/newBubble.js";define("pages/asyncCom/st-act-task/components/task/newBubble.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-task/components/task/newBubble"],{4860:function(t,e,n){},"78b0":function(t,e,n){n.r(e);var o=n("ed09");function r(t,e){var n="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!n){if(Array.isArray(t)||(n=function(t,e){if(t){if("string"==typeof t)return c(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return c(t,e)}}(t))||e&&t&&"number"==typeof t.length){n&&(t=n);var o=0,r=function(){};return{s:r,n:function(){return o>=t.length?{done:!0}:{done:!1,value:t[o++]}},e:function(t){throw t},f:r}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,a=!0,l=!1;return{s:function(){n=n.call(t)},n:function(){var t=n.next();return a=t.done,t},e:function(t){l=!0,i=t},f:function(){try{!a&&null!=n.return&&n.return()}finally{if(l)throw i}}}}function c(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,o=new Array(e);n<e;n++)o[n]=t[n];return o}var i={inject:{stockBridge:{default:{}}},props:{config:{type:Object,default:function(){return{bubblelocal:"up",arrowforel:"right",arrowforbubble:"right",text:"文案内容",selector:"目标元素",otherheight:12}}}},setup:function(t,e){var n=e.emit,c=(Object(o.getCurrentInstance)().proxy||Object(o.getCurrentInstance)(),Object(o.ref)({opacity:0})),i=Object(o.ref)({}),a=Object(o.ref)({});function l(){n("hideNewbubble")}return Object(o.onMounted)((function(){window.addEventListener("touchstart",l,!1),setTimeout((function(){Object(o.nextTick)((function(){try{var e,o,l=function(t){var e,n=r(t);try{for(n.s();!(e=n.n()).done;){var o=e.value,c=o.getBoundingClientRect();if(c.x>=0&&c.width>0)return o}}catch(t){n.e(t)}finally{n.f()}return null}(document.querySelectorAll(null===(e=t.config)||void 0===e?void 0:e.selector));if(!l)return;var u=l.getBoundingClientRect(),f=document.querySelector(".coin-task-bubble-text").getBoundingClientRect(),b=document.querySelector(".coin-task-bubble-arrow").getBoundingClientRect(),s=t.config.bubblelocal,h=t.config.arrowforel,d=t.config.arrowforbubble,p="",g="",w="";"up"===s?(p="".concat(u.top-f.height-b.height-(+t.config.otherheight||0),"px"),"left"===h?g="".concat(u.left+(+t.config.otherleft||0),"px"):"mid"===h?g="".concat(u.left+u.width/2-b.width/2+(+t.config.otherleft||0),"px"):"right"===h&&(g="".concat(u.left+u.width-b.width+(+t.config.otherleft||0),"px")),"left"===d||("mid"===d?w="".concat(-f.width/2+b.width/2,"px"):"right"===d&&(w="".concat(-f.width+b.width,"px")))):"down"===s&&(p="".concat(u.top+u.height+(+t.config.otherheight||0),"px"),"left"===h?g="".concat(u.left+(+t.config.otherleft||0),"px"):"mid"===h?g="".concat(u.left+u.width/2-b.width/2+(+t.config.otherleft||0),"px"):"right"===h&&(g="".concat(u.left+u.width-b.width+(+t.config.otherleft||0),"px")),"left"===d||("mid"===d?w="".concat(-f.width/2+b.width/2,"px"):"right"===d&&(w="".concat(-f.width+b.width,"px")))),c.value={top:p,left:g,opacity:1,position:(null===(o=t.config)||void 0===o?void 0:o.position)||"fixed"},i.value={top:""},a.value={left:w,top:""},n("taskRealShow"),setTimeout((function(){n("hideNewbubble")}),2e3)}catch(t){}}))}),800)})),Object(o.onBeforeUnmount)((function(){window&&window.removeEventListener("touchstart",l)})),{bubbleStyle:c,arrowStyle:i,textStyle:a}}},a=(n("bbd7"),n("2877")),l=Object(a.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"137445b2",null);e.default=l.exports},bbd7:function(t,e,n){var o=n("4860");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-task/components/task/newBubble-create-component",{"/pages/asyncCom/st-act-task/components/task/newBubble-create-component":function(t,e,n){n("543d").createComponent(n("78b0"))}},[["/pages/asyncCom/st-act-task/components/task/newBubble-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-task/components/task/newBubble.js'});require("pages/asyncCom/st-act-task/components/task/newBubble.js");$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./pages/asyncCom/st-act-task/components/task/newGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-act-task/components/task/newGuide.wxml'] = [$gwx1_XC_20, './pages/asyncCom/st-act-task/components/task/newGuide.wxml'];else __wxAppCode__['pages/asyncCom/st-act-task/components/task/newGuide.wxml'] = $gwx1_XC_20( './pages/asyncCom/st-act-task/components/task/newGuide.wxml' );
	;__wxRoute = "pages/asyncCom/st-act-task/components/task/newGuide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-act-task/components/task/newGuide.js";define("pages/asyncCom/st-act-task/components/task/newGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-act-task/components/task/newGuide"],{ce0d:function(e,t,n){},e78a:function(e,t,n){var a=n("ce0d");n.n(a).a},eb94:function(e,t,n){n.r(t);var a={props:{config:{type:Object,default:function(){}}},setup:function(e,t){var n=t.emit;n("taskRealShow"),setTimeout((function(){n("hideNewguide")}),2e3)}},o=(n("e78a"),n("2877")),c=Object(o.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"c21d0f02",null);t.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-act-task/components/task/newGuide-create-component",{"/pages/asyncCom/st-act-task/components/task/newGuide-create-component":function(e,t,n){n("543d").createComponent(n("eb94"))}},[["/pages/asyncCom/st-act-task/components/task/newGuide-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-act-task/components/task/newGuide.js'});require("pages/asyncCom/st-act-task/components/task/newGuide.js");$gwx1_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_21 || [];
function gz$gwx1_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'show']],[[6],[[7],[3,'curData']],[3,'list']]],[[6],[[6],[[7],[3,'curData']],[3,'list']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'curData']],[3,'list']])
Z(z[1])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'list-item']],[1,'_div']],[1,'data-v-a0ab619e']],[[2,'+'],[1,'list-item'],[[7],[3,'index']]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'handleDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'curData.list']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'marketIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_21=true;
var x=['./pages/asyncCom/st-choose-recommend/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_21_1()
var c4E=_v()
_(r,c4E)
if(_oz(z,0,e,s,gg)){c4E.wxVkey=1
var h5E=_v()
_(c4E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_mz(z,'view',['bindtap',5,'class',1,'data-event-opts',2],[],o8E,c7E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,8,o8E,c7E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,3,o6E,e,s,gg,h5E,'item','index','index')
}
c4E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_21";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-choose-recommend/components/recommend/index.wxml'] = [$gwx1_XC_21, './pages/asyncCom/st-choose-recommend/components/recommend/index.wxml'];else __wxAppCode__['pages/asyncCom/st-choose-recommend/components/recommend/index.wxml'] = $gwx1_XC_21( './pages/asyncCom/st-choose-recommend/components/recommend/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-choose-recommend/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-choose-recommend/components/recommend/index.js";define("pages/asyncCom/st-choose-recommend/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-choose-recommend/components/recommend/index"],{"0077":function(t,e,n){},"28c0":function(t,e,n){var r=n("ef4b"),o=n("d9eb"),i=(n("fed2"),n("9051")),c=n("4738"),u=(n.n(c),"mp"===i.e.ENV?o.a:r.a);e.default=u},4738:function(t,e){},5933:function(t,e,n){n.d(e,"a",(function(){return u}));var r=n("fed2");function o(t){return(o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function i(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,c(r.key),r)}}function c(t){var e=function(t,e){if("object"!==o(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var r=n.call(t,e||"default");if("object"!==o(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===o(e)?e:String(e)}var u=function(){function t(e,n,o){(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,t),this.targetSelector="",this.observer=null,this.frozen=!1,this.options=null,this.callback=null,this.ctx=null,this.targetSelector=e,o&&(this.ctx=o.context||o),this.options=Object(r.b)(n)}return function(t,e,n){e&&i(t.prototype,e),n&&i(t,n),Object.defineProperty(t,"prototype",{writable:!1})}(t,[{key:"threshold",get:function(){return this.options.intersection&&"number"==typeof this.options.intersection.threshold?this.options.intersection.threshold:0}},{key:"initObserver",value:function(){var t=this;if(this.observer&&this.destroyObserver(),!this.frozen){if(this.callback=function(e,n){t.options.callback(e,n),e&&t.options.once&&(t.frozen=!0,t.destroyObserver())},this.callback&&this.options.throttle){var e=(this.options.throttleOptions||{}).leading;this.callback=Object(r.c)(this.callback,this.options.throttle,{leading:function(t){return"both"===e||"visible"===e&&t||"hidden"===e&&!t}})}this.createObserver()}}},{key:"destroyObserver",value:function(){this.observer&&(this.observer.disconnect(),this.observer=null),this.callback&&(this.callback=null)}}]),t}()},"739f":function(t,e,n){n.r(e);var r=n("527eb"),o={props:{realId:{type:String,default:""},isCurrent:{type:Boolean,default:!1},scodeList:{type:Array,default:function(){return[]}}},setup:function(t){return Object(r.a)(t)}},i=(n("cc3e"),n("2877")),c=Object(i.a)(o,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e,n){var r;return n=((r=arguments[arguments.length-1].currentTarget.dataset).eventParams||r["event-params"]).item,e.stopPropagation(),t.handleAdd(n)})}),[],!1,null,"a0ab619e",null);e.default=c.exports},cc3e:function(t,e,n){var r=n("0077");n.n(r).a},d9eb:function(t,e,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function o(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,i(r.key),r)}}function i(t){var e=function(t,e){if("object"!==r(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var o=n.call(t,e||"default");if("object"!==r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===r(e)?e:String(e)}function c(t,e){return(c=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}function u(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var n,r=l(t);if(e){var o=l(this).constructor;n=Reflect.construct(r,arguments,o)}else n=r.apply(this,arguments);return a(this,n)}}function a(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}function l(t){return(l=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}n.d(e,"a",(function(){return s}));var s=function(t){!function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&c(t,e)}(n,t);var e=u(n);function n(t,r,o){var i;return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,n),"string"==typeof(i=e.call(this,t,r,o)).targetSelector&&i.initObserver(),i}return function(t,e,n){e&&o(t.prototype,e),n&&o(t,n),Object.defineProperty(t,"prototype",{writable:!1})}(n,[{key:"interactionOptions",get:function(){var t=this.options.intersection,e=void 0===t?{}:t,n=e.thresholds,r=void 0===n?[0]:n,o=e.initialRatio,i=void 0===o?0:o,c=e.observeAll;return{thresholds:r,initialRatio:i,observeAll:void 0!==c&&c}}},{key:"createObserver",value:function(){var t=this;this.observer=wx.createIntersectionObserver(this.ctx,this.interactionOptions),this.observer.relativeToViewport().observe(this.targetSelector,(function(e){t.callback&&e.intersectionRatio>t.threshold&&t.callback(!0,e)}))}}]),n}(n("5933").a)},ef4b:function(t,e,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function o(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,i(r.key),r)}}function i(t){var e=function(t,e){if("object"!==r(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var o=n.call(t,e||"default");if("object"!==r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===r(e)?e:String(e)}function c(t,e){return(c=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}function u(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var n,r=l(t);if(e){var o=l(this).constructor;n=Reflect.construct(r,arguments,o)}else n=r.apply(this,arguments);return a(this,n)}}function a(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}function l(t){return(l=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}n.d(e,"a",(function(){return s}));var s=function(t){!function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&c(t,e)}(n,t);var e=u(n);function n(t,r,o){var i;return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,n),(i=e.call(this,t,r,o)).el=null,i.oldResult=!1,"string"==typeof t?i.el=document.querySelector(t):t instanceof Element&&(i.el=t),i.el instanceof Element&&i.initObserver(),i}return function(t,e,n){e&&o(t.prototype,e),n&&o(t,n),Object.defineProperty(t,"prototype",{writable:!1})}(n,[{key:"interactionOptions",get:function(){var t=this.options.intersection||{},e=t.root,n=t.rootMargin,r={threshold:this.threshold};return e&&(e instanceof Element||e instanceof Document)&&(r.root=e),n&&"string"==typeof n&&(r.rootMargin=n),r}},{key:"createObserver",value:function(){var t=this;this.oldResult=void 0,"undefined"!=typeof IntersectionObserver&&(this.observer=new IntersectionObserver((function(e){var n=e[0];if(e.length>1){var r=e.find((function(t){return t.isIntersecting}));r&&(n=r)}if(t.callback){var o=n.isIntersecting&&n.intersectionRatio>=t.threshold;if(o===t.oldResult)return;t.oldResult=o,t.callback(o,n)}}),this.interactionOptions),this.ctx?this.ctx.$nextTick((function(){t.observer&&t.observer.observe(t.el)})):this.observer&&this.observer.observe(this.el))}}]),n}(n("5933").a)},fed2:function(t,e,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function o(t){return function(t){if(Array.isArray(t))return i(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return i(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return i(t,e)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function i(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function c(t){return"function"==typeof t?{callback:t}:t}function u(t,e,n){var r,i,c,u=function(u){for(var a=arguments.length,l=new Array(a>1?a-1:0),s=1;s<a;s++)l[s-1]=arguments[s];if(c=l,!r||u!==i){var f=n||{},p=f.leading;"function"==typeof p&&(p=p(u,i)),(!r||u!==i)&&p&&t.apply(void 0,[u].concat(o(c))),i=u,clearTimeout(r),r=setTimeout((function(){t.apply(void 0,[u].concat(o(c))),r=null}),e)}};return u._clear=function(){clearTimeout(r),r=null},u}function a(t,e){if(t===e)return!0;if("object"===r(t)&&null!==t&&"object"===r(e)&&null!==e){var n=Object.keys(t),o=Object.keys(e);if(n.length!==o.length)return!1;for(var i=0,c=n;i<c.length;i++){var u=c[i];if(!a(t[u],e[u]))return!1}return!0}return!1}n.d(e,"b",(function(){return c})),n.d(e,"c",(function(){return u})),n.d(e,"a",(function(){return a}))}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-choose-recommend/components/recommend/index-create-component",{"/pages/asyncCom/st-choose-recommend/components/recommend/index-create-component":function(t,e,n){n("543d").createComponent(n("739f"))}},[["/pages/asyncCom/st-choose-recommend/components/recommend/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-choose-recommend/components/recommend/index.js'});require("pages/asyncCom/st-choose-recommend/components/recommend/index.js");$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./pages/asyncCom/st-components/mp/Navbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-components/mp/Navbar/index.wxml'] = [$gwx1_XC_22, './pages/asyncCom/st-components/mp/Navbar/index.wxml'];else __wxAppCode__['pages/asyncCom/st-components/mp/Navbar/index.wxml'] = $gwx1_XC_22( './pages/asyncCom/st-components/mp/Navbar/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-components/mp/Navbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-components/mp/Navbar/index.js";define("pages/asyncCom/st-components/mp/Navbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/typeof");require("../../../../../@babel/runtime/helpers/Arrayincludes"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-components/mp/Navbar/index"],{"234e":function(e,t,n){n.r(t);var r=n("a34a"),i=n.n(r),a=n("556d"),o=n("631f");function u(e){return(u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function c(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){f(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function f(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==u(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==u(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===u(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function p(e,t,n,r,i,a,o){try{var u=e[a](o),s=u.value}catch(e){return void n(e)}u.done?t(s):Promise.resolve(s).then(r,i)}function d(e){return function(){var t=this,n=arguments;return new Promise((function(r,i){var a=e.apply(t,n);function o(e){p(a,r,i,o,u,"next",e)}function u(e){p(a,r,i,o,u,"throw",e)}o(void 0)}))}}var l=new(n.n(o).a),v={name:"Navbar",props:{defaultActiveTab:{type:String,default:""},hasAccount:{type:Boolean,default:!0},redPointShowArr:{type:Array,default:function(){return[]}},preloadIcons:{type:Array,default:function(){return[]}},tabList:{type:Array,default:function(){return a.d}},grayTabList:{type:Array,default:function(){return a.b}},needGray:{type:Boolean,default:!1},grayStr:{type:String,default:""},wujiCfg:{type:Object,default:function(){return{appid:"base",schemaid:"navbar_gray",rowid:1}}},wujiSdk:{type:Object,default:null},skin:{type:String,default:"white"},navbarVersion:{type:String,default:"v1"},applyTabConfig:{type:Object,default:a.a},skinTabConfig:{type:Object,default:a.f},mpStyle:{type:Boolean,default:!1}},data:function(){return{navs:a.d.map((function(e){return e})),curActiveTab:"",isGrayUser:!1,redPointTabs:[]}},watch:{isGrayUser:{handler:function(e){if(this.navs=this.tabList.map((function(e){return e})),e){var t=this.navs.find((function(e){return"apply"===e.id})),n=this.grayTabList.map((function(e){return e}));if(t){var r=n.findIndex((function(e){return"asset"===e.id}));n.splice(r,1,t)}this.navs=n}this.navs=this.navs.sort((function(e,t){return e.pos-t.pos}))},immediate:!0},hasAccount:{handler:function(){this.updateAssetTab()},immediate:!0},redPointShowArr:function(e){this.redPointTabs=e},defaultActiveTab:{handler:function(e){this.curActiveTab=e},immediate:!0},skin:{handler:function(){this.updateSkinTabs()},immediate:!0}},created:function(){var e=this;return d(i.a.mark((function t(){return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!e.needGray){t.next=10;break}if(e.wujiSdk){t.next=7;break}return t.abrupt("return");case 7:e.judgeGrayUser();case 8:t.next=11;break;case 10:e.$emit("judgeGrayUser",e.isGrayUser);case 11:t.next=16;break;case 13:t.prev=13,t.t0=t.catch(0);case 16:case"end":return t.stop()}}),t,null,[[0,13]])})))()},methods:{updateAssetTab:function(){var e=this.hasAccount,t=a.d.find((function(e){return"asset"===e.id}));e||(t=this.applyTabConfig);var n=this.navs.find((function(e){return"asset"===e.id})),r=n?"asset":"apply";(n&&!e||!n&&e)&&this.updateTab(r,t),this.updateSkinTabs()},clickTab:function(e,t){this.curActiveTab=e,this.$emit("clickTab",e,t)},updateTab:function(e,t){var n=this.navs.findIndex((function(t){return t.id===e}));-1!==n&&((!t.pos||t.pos!==this.navs[n].pos)&&(t.pos=this.navs[n].pos),this.navs.splice(n,1,t))},updateSkinTabs:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=t;0===t.length&&(n=this.skinTabConfig[this.skin]||[]),n.forEach((function(t){var n=t.id,r=e.navs.find((function(e){return e.id===n})),i=c({},r);i.iconLink=t.iconLink||(null==r?void 0:r.iconLink)||"",i.activeIconLink=t.activeIconLink||(null==r?void 0:r.activeIconLink)||"",e.updateTab(n,i)}))},getCurTab:function(){var e=this;return this.navs.find((function(t){return t.id===e.curActiveTab}))},judgeGrayUser:function(){var e=this;return d(i.a.mark((function t(){var n,r;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.grayStr,void 0!==e.grayStr){t.next=5;break}return t.next=4,e.getWujiData();case 4:n=t.sent;case 5:(r=l.get("wzq_qluin"))&&(e.isGrayUser=n.includes(r.slice(-1).toLowerCase()),e.$emit("judgeGrayUser",e.isGrayUser));case 7:case"end":return t.stop()}}),t)})))()},getWujiData:function(){var e=this;return d(i.a.mark((function t(){var n,r,a;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.wujiSdk.get({appid:e.wujiCfg.appid,schemaid:e.wujiCfg.schemaid,rowid:e.wujiCfg.rowid});case 3:return r=t.sent,a=null==r||null===(n=r.data)||void 0===n?void 0:n.grayStr,t.abrupt("return",a);case 8:return t.prev=8,t.t0=t.catch(0),t.abrupt("return","");case 12:case"end":return t.stop()}}),t,null,[[0,8]])})))()}}},b=(n("ea57"),n("2877")),m=Object(b.a)(v,(function(){var e=this,t=(e.$createElement,e._self._c,e.__map(e.navs,(function(t,n){return{$orig:e.__get_orig(t),g0:e.redPointTabs.includes(t.id)}})));e.$mp.data=Object.assign({},{$root:{l0:t}})}),[],!1,null,"13272318",null);t.default=m.exports},"2ee6":function(e,t,n){},"651e":function(t,n){t.exports=function(e){function t(r){if(n[r])return n[r].exports;var i=n[r]={i:r,l:!1,exports:{}};return e[r].call(i.exports,i,i.exports,t),i.l=!0,i.exports}var n={};return t.m=e,t.c=n,t.d=function(e,n,r){t.o(e,n)||Object.defineProperty(e,n,{configurable:!1,enumerable:!0,get:r})},t.n=function(e){var n=e&&e.__esModule?function(){return e.default}:function(){return e};return t.d(n,"a",n),n},t.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},t.p="",t(t.s=0)}([function(t,n,r){var i="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)},a=r(1);t.exports=function(e,n){var r=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],o="object"===("undefined"==typeof document?"undefined":i(document))&&"string"==typeof document.cookie,u="object"===(void 0===e?"undefined":i(e))&&"object"===(void 0===n?"undefined":i(n))&&void 0!==t,s=!o&&!u||o&&u,c=function(t){if(u){var r=e.headers.cookie||"";return t&&(r=(r=n.getHeaders())["set-cookie"]?r["set-cookie"].map((function(e){return e.split(";")[0]})).join(";"):""),r}if(o)return document.cookie||""},f=function(){var e=n.getHeader("Set-Cookie");return(e="string"==typeof e?[e]:e)||[]},p=function(e){return n.setHeader("Set-Cookie",e)},d=function(e,t){if(!t)return e;try{return JSON.parse(e)}catch(t){return e}},l={parseJSON:r,set:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{path:"/"};if(!s)if(t="object"===(void 0===t?"undefined":i(t))?JSON.stringify(t):t,u){var r=f();r.push(a.serialize(e,t,n)),p(r)}else document.cookie=a.serialize(e,t,n)},setAll:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];s||Array.isArray(e)&&e.forEach((function(e){var t=e.name,n=void 0===t?"":t,r=e.value,i=void 0===r?"":r,a=e.opts,o=void 0===a?{path:"/"}:a;l.set(n,i,o)}))},get:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{fromRes:!1,parseJSON:l.parseJSON};if(s)return"";var n=a.parse(c(t.fromRes)),r=n[e];return d(r,t.parseJSON)},getAll:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{fromRes:!1,parseJSON:l.parseJSON};if(s)return{};var t=a.parse(c(e.fromRes));for(var n in t)t[n]=d(t[n],e.parseJSON);return t},remove:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{path:"/"};s||(t.expires=new Date(0),l.set(e,"",t))},removeAll:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{path:"/"};if(!s){var t=a.parse(c());for(var n in t)l.remove(n,e)}},nodeCookie:a};return l}},function(e,t,n){function r(e,t){try{return t(e)}catch(t){return e}}t.parse=function(e,t){if("string"!=typeof e)throw new TypeError("argument str must be a string");for(var n={},a=t||{},u=e.split(o),s=a.decode||i,c=0;c<u.length;c++){var f=u[c],p=f.indexOf("=");if(!(p<0)){var d=f.substr(0,p).trim(),l=f.substr(++p,f.length).trim();'"'==l[0]&&(l=l.slice(1,-1)),null==n[d]&&(n[d]=r(l,s))}}return n},t.serialize=function(e,t,n){var r=n||{},i=r.encode||a;if("function"!=typeof i)throw new TypeError("option encode is invalid");if(!u.test(e))throw new TypeError("argument name is invalid");var o=i(t);if(o&&!u.test(o))throw new TypeError("argument val is invalid");var s=e+"="+o;if(null!=r.maxAge){var c=r.maxAge-0;if(isNaN(c))throw new Error("maxAge should be a Number");s+="; Max-Age="+Math.floor(c)}if(r.domain){if(!u.test(r.domain))throw new TypeError("option domain is invalid");s+="; Domain="+r.domain}if(r.path){if(!u.test(r.path))throw new TypeError("option path is invalid");s+="; Path="+r.path}if(r.expires){if("function"!=typeof r.expires.toUTCString)throw new TypeError("option expires is invalid");s+="; Expires="+r.expires.toUTCString()}if(r.httpOnly&&(s+="; HttpOnly"),r.secure&&(s+="; Secure"),r.sameSite)switch("string"==typeof r.sameSite?r.sameSite.toLowerCase():r.sameSite){case!0:s+="; SameSite=Strict";break;case"lax":s+="; SameSite=Lax";break;case"strict":s+="; SameSite=Strict";break;case"none":s+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return s};var i=decodeURIComponent,a=encodeURIComponent,o=/; */,u=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/}])},ea57:function(e,t,n){var r=n("2ee6");n.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-components/mp/Navbar/index-create-component",{"/pages/asyncCom/st-components/mp/Navbar/index-create-component":function(e,t,n){n("543d").createComponent(n("234e"))}},[["/pages/asyncCom/st-components/mp/Navbar/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-components/mp/Navbar/index.js'});require("pages/asyncCom/st-components/mp/Navbar/index.js");$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showAdv']],[[7],[3,'premoteNew']]],[[7],[3,'advPicInfo']]],[[6],[[7],[3,'advPicInfo']],[3,'ad_pic']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'] = [$gwx1_XC_23, './pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'];else __wxAppCode__['pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'] = $gwx1_XC_23( './pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml' );
	;__wxRoute = "pages/asyncCom/st-delivery-guide-pulldown-access/src/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js";define("pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp"],{"10c0":function(e,t,i){},"40de":function(e,t,i){(function(e){var n=i("a34a"),o=i.n(n);function r(e,t,i,n,o,r,s){try{var l=e[r](s),a=l.value}catch(e){return void i(e)}l.done?t(a):Promise.resolve(a).then(n,o)}function s(e){return function(){var t=this,i=arguments;return new Promise((function(n,o){var s=e.apply(t,i);function l(e){r(s,n,o,l,a,"next",e)}function a(e){r(s,n,o,l,a,"throw",e)}l(void 0)}))}}t.a={props:["premote"],inject:{stockBridge:{default:function(){}}},data:function(){return{advConfig:null,advPicInfo:null,advStyleConfig:{},showAdv:!1,premoteNew:null,elTopCal:""}},watch:{premote:{immediate:!0,handler:function(e){var t,i,n,o,r,s,l=this;e&&(this.premoteNew=e,e.ad_list&&e.ad_list.length>0&&(this.advConfig=e.ad_list[0]),this.advStyleConfig=JSON.parse(null==e||null===(t=e.component_param)||void 0===t||null===(i=t.component_style)||void 0===i?void 0:i.template),this.advPicInfo=null===(n=this.stockBridge)||void 0===n||null===(o=n.deliverySdk)||void 0===o?void 0:o.deliveryFormatPic(this.premoteNew),this.preSettimeout&&clearTimeout(this.preSettimeout),this.preSettimeout=null,null!==(r=this.advStyleConfig)&&void 0!==r&&r.pre_wait_second?this.preSettimeout=setTimeout((function(){l.showGuide()}),1e3*(null===(s=this.advStyleConfig)||void 0===s?void 0:s.pre_wait_second)):this.showGuide())}}},onPageHide:function(){this.closeAndClear()},methods:{closeAndClear:function(){this.showAdv=!1,this.hideSettimeout&&clearTimeout(this.hideSettimeout),this.hideSettimeout=null,this.preSettimeout&&clearTimeout(this.preSettimeout),this.preSettimeout=null},showGuide:function(){var e,t,i=this;this.showAdv=!0,this.calBubblePosition(),this.reportShow(),this.hideSettimeout&&clearTimeout(this.hideSettimeout),this.hideSettimeout=null,null!==(e=this.advStyleConfig)&&void 0!==e&&e.exp_hold_s&&(this.hideSettimeout=setTimeout((function(){i.showAdv=!1}),1e3*(null===(t=this.advStyleConfig)||void 0===t?void 0:t.exp_hold_s)))},calBubblePosition:function(){var e=this;return s(o.a.mark((function t(){var i,n,r,s,l,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,i=wx.createSelectorQuery().in(e.$parent).select(".delivery-guide-pulldown-access")){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,e.getNodeWidth(i);case 6:if(n=t.sent){t.next=9;break}return t.abrupt("return");case 9:r=n.height,s=n.top,l=e.getWindowWidth(),a=750/l,e.elTopCal="".concat(s+r+12/a,"px"),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(0),e.elTopCal="182px";case 18:case"end":return t.stop()}}),t,null,[[0,15]])})))()},getWindowWidth:function(){var t;return e.getSystemInfo({success:function(e){t=e.windowWidth}}),t},getNodeWidth:function(e){return s(o.a.mark((function t(){var i;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,new Promise((function(t){e.boundingClientRect((function(e){t(e)})).exec()}));case 2:return i=t.sent,t.abrupt("return",i);case 4:case"end":return t.stop()}}),t)})))()},reportShow:function(){var e,t;null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"show")},clickAdv:function(){var e,t;this.closeAndClear(),null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"click")}}}}).call(this,i("543d").default)},"855a":function(e,t,i){i.r(t);var n=i("40de").a,o=(i("e0ec"),i("2877")),r=Object(o.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"6687b1c8",null);t.default=r.exports},e0ec:function(e,t,i){var n=i("10c0");i.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component",{"/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component":function(e,t,i){i("543d").createComponent(i("855a"))}},[["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js'});require("pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js");$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showAdv']],[[7],[3,'advConfig']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'pop-adv']],[1,'adv-pic']],[1,'_div']],[1,'data-v-249736d5']],[[2,'?:'],[[7],[3,'advReadyDisplay']],[1,'adv-popup-visible'],[1,'']]],[[2,'?:'],[[7],[3,'isCloseByAnimate']],[1,'unadv-popup-visible'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'pop-cnt-adv _div data-v-249736d5'])
Z([3,'delivery-guide-addstock-container _div data-v-249736d5'])
Z([[7],[3,'subtitle']])
Z([[6],[[7],[3,'advContentConfig']],[3,'ad_pic']])
Z([[7],[3,'showUninterest']])
Z(z[1])
Z([3,'delivery-guide-addstock-tips _div data-v-249736d5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'tipsChecked']])
Z([[2,'!'],[[7],[3,'tipsChecked']]])
Z([[2,'=='],[[6],[[7],[3,'advStyleConfig']],[3,'can_close']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./pages/asyncCom/st-delivery-guide-subscribe/src/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'view',['catchtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'class',4,e,s,gg)
var cKF=_n('view')
_rz(z,cKF,'class',5,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,6,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,7,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(cKF,aNF)
if(_oz(z,8,e,s,gg)){aNF.wxVkey=1
var tOF=_mz(z,'view',['catchtap',9,'class',1,'data-event-opts',2],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,12,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,13,e,s,gg)){bQF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
_(aNF,tOF)
}
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
_(hIF,cKF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,14,e,s,gg)){oJF.wxVkey=1
}
oJF.wxXCkey=1
_(cHF,hIF)
_(fGF,cHF)
}
fGF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-delivery-guide-subscribe/src/index.wxml'] = [$gwx1_XC_24, './pages/asyncCom/st-delivery-guide-subscribe/src/index.wxml'];else __wxAppCode__['pages/asyncCom/st-delivery-guide-subscribe/src/index.wxml'] = $gwx1_XC_24( './pages/asyncCom/st-delivery-guide-subscribe/src/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-delivery-guide-subscribe/src/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-delivery-guide-subscribe/src/index.js";define("pages/asyncCom/st-delivery-guide-subscribe/src/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-delivery-guide-subscribe/src/index"],{"0104":function(e,t,i){},7269:function(e,t,i){i.r(t);var n=i("9051"),o={props:["premote"],data:function(){return{showAdv:!1,advReadyDisplay:!1,advConfig:null,advStyleConfig:{},advContentConfig:{},premoteNew:null,isCloseByAnimate:!1,showUninterest:!1,tipsChecked:!1,subtitle:""}},computed:{},onPageHide:function(){this.isCloseByAnimate=!1},watch:{premote:{immediate:!0,handler:function(e){var t=this;if(e)try{this.$nextTick((function(){var i,n,o,s,d,l,a;t.premoteNew=e,e.ad_list&&e.ad_list.length>0&&(t.advConfig=e.ad_list[0]),t.advStyleConfig=JSON.parse(null==e||null===(i=e.component_param)||void 0===i||null===(n=i.component_style)||void 0===n?void 0:n.template),t.advContentConfig=(null==e||null===(o=e.component_param)||void 0===o?void 0:o.component_content)||{},t.showUninterest=1===(null===(s=t.advStyleConfig)||void 0===s?void 0:s.uninterest),t.subtitle=(null===(d=t.advContentConfig)||void 0===d?void 0:d.guide_subscribe_subtitle)||"",null!==(l=t.advStyleConfig)&&void 0!==l&&l.pre_wait_second?setTimeout((function(){t.showCurtainAdv()}),1e3*(null===(a=t.advStyleConfig)||void 0===a?void 0:a.pre_wait_second)):t.showCurtainAdv()}))}catch(e){}}}},methods:{reportShow:function(){var e;null===n.e||void 0===n.e||null===(e=n.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"brow")},closeAdv:function(){var e,t;this.showAdv=!1,null===n.e||void 0===n.e||null===(e=n.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"close"),this.tipsChecked&&(null===n.e||void 0===n.e||null===(t=n.e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premoteNew,"uninterest"))},clickAdv:function(){var e,t,i=this;this.showAdv=!1,null===n.e||void 0===n.e||null===(e=n.e.deliverySdk)||void 0===e||e.deliveryMtaAndRport(this.premoteNew,"click"),this.tipsChecked&&(null===n.e||void 0===n.e||null===(t=n.e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premoteNew,"uninterest")),setTimeout((function(){var e;wx.navigateTo({url:"/pages/additional/webview/index?url=".concat(encodeURIComponent("".concat("https://zqact01.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=").concat(null===(e=i.advContentConfig)||void 0===e?void 0:e.guide_subscribe_stat)))})}),200)},close:function(){null===n.e||void 0===n.e||n.e.report("yy.general.delivery_guide_subscribe_close_blank"),this.advReadyDisplay=!1,this.closeAdv()},checkTips:function(){this.tipsChecked=!this.tipsChecked},closeByAnimate:function(){var e=this;this.isCloseByAnimate=!0,setTimeout((function(){e.closeAdv()}),300)},showCurtainAdv:function(){var e,t,i=this;this.advReadyDisplay=!0,this.showAdv=!0,this.reportShow(),null!==(e=this.advStyleConfig)&&void 0!==e&&e.exp_hold_s&&setTimeout((function(){i.showAdv=!1}),1e3*(null===(t=this.advStyleConfig)||void 0===t?void 0:t.exp_hold_s))}}},s=(i("b036"),i("2877")),d=Object(s.a)(o,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.close()},e.e1=function(t){return t.stopPropagation(),e.checkTips()},e.e2=function(t){return t.stopPropagation(),e.closeByAnimate()},e.e3=function(t){return t.stopPropagation(),e.clickAdv(t)},e.e4=function(t){return t.stopPropagation(),e.closeByAnimate()})}),[],!1,null,"249736d5",null);t.default=d.exports},b036:function(e,t,i){var n=i("0104");i.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-delivery-guide-subscribe/src/index-create-component",{"/pages/asyncCom/st-delivery-guide-subscribe/src/index-create-component":function(e,t,i){i("543d").createComponent(i("7269"))}},[["/pages/asyncCom/st-delivery-guide-subscribe/src/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-delivery-guide-subscribe/src/index.js'});require("pages/asyncCom/st-delivery-guide-subscribe/src/index.js");$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5b9002aa']],[1,'semi-mask-wrapper']],[[2,'?:'],[[7],[3,'showContent']],[1,'in'],[1,'out']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5b9002aa']],[1,'semi-mask-content']],[[2,'?:'],[[7],[3,'showContent']],[1,'up'],[1,'down']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./pages/asyncCom/st-semi-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var xSF=_mz(z,'view',['catchtap',0,'catchtouchmove',1,'class',1,'data-event-opts',2],[],e,s,gg)
var oTF=_mz(z,'view',['catchtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var fUF=_n('slot')
_(oTF,fUF)
_(xSF,oTF)
_(r,xSF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-semi-modal/index.wxml'] = [$gwx1_XC_25, './pages/asyncCom/st-semi-modal/index.wxml'];else __wxAppCode__['pages/asyncCom/st-semi-modal/index.wxml'] = $gwx1_XC_25( './pages/asyncCom/st-semi-modal/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-semi-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-semi-modal/index.js";define("pages/asyncCom/st-semi-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-semi-modal/index"],{6588:function(e,n,o){o.r(n);var t=o("ed09"),a={setup:function(e,n){var o=n.emit,a=Object(t.ref)(!0);return{showContent:a,closeSemimask:function(){a.value=!1;var e=setTimeout((function(){o("closeSemimask"),clearTimeout(e)}),300)}}}},s=(o("cdcd"),o("2877")),c=Object(s.a)(a,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(e){return e.stopPropagation(),void e.preventDefault()},e.e1=function(n){return n.stopPropagation(),e.closeSemimask(n)},e.e2=function(e){e.stopPropagation()})}),[],!1,null,"5b9002aa",null);n.default=c.exports},"7b56":function(e,n,o){},cdcd:function(e,n,o){var t=o("7b56");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-semi-modal/index-create-component",{"/pages/asyncCom/st-semi-modal/index-create-component":function(e,n,o){o("543d").createComponent(o("6588"))}},[["/pages/asyncCom/st-semi-modal/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-semi-modal/index.js'});require("pages/asyncCom/st-semi-modal/index.js");$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([1,true])
Z([3,'__l'])
Z([[4],[[5],[[5],[[5],[1,'yy-redpocket-choose']],[1,'vue-ref']],[[7],[3,'stockNameClass']]]])
Z([3,'redbagBox'])
Z([3,'66460d5c-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./pages/asyncCom/st-wave-redbag/components/redbag-activity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var hWF=_v()
_(r,hWF)
if(_oz(z,0,e,s,gg)){hWF.wxVkey=1
var oXF=_mz(z,'redbag',['animation',1,'bind:__l',1,'class',2,'data-ref',3,'vueId',4],[],e,s,gg)
_(hWF,oXF)
}
hWF.wxXCkey=1
hWF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/index.wxml'] = [$gwx1_XC_26, './pages/asyncCom/st-wave-redbag/components/redbag-activity/index.wxml'];else __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/index.wxml'] = $gwx1_XC_26( './pages/asyncCom/st-wave-redbag/components/redbag-activity/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-wave-redbag/components/redbag-activity/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-wave-redbag/components/redbag-activity/index.js";define("pages/asyncCom/st-wave-redbag/components/redbag-activity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-wave-redbag/components/redbag-activity/index"],{2184:function(t,e,o){o.r(e);var r=o("5a0c"),n=o.n(r),i=o("9051"),c=o("28c0"),s=o("7f18"),a={sz:0,sh:1},u=null,l=null,f={props:{stock:{type:Object,default:function(){}},scode:{type:String,default:""},type:{type:String,default:""},name:{type:String,default:""},chooseSymbol:{type:String,default:""},redpockets:{type:Array,default:function(){return[]}}},components:{redbag:function(){o.e("/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag").then(function(){return resolve(o("ec31"))}.bind(null,o)).catch(o.oe)}},data:function(){return{show:!1,curStock:{}}},computed:{stockNameClass:function(){return"yy-redpocket-choose yy-redpocket-choose-".concat(this.curStock.scode||this.curStock.code).concat(this.curStock.type||this.curStock.market)}},methods:{initStock:function(){this.scode&&this.type&&this.name&&this.chooseSymbol?this.curStock={scode:this.scode,type:this.type,name:this.name,chooseSymbol:this.chooseSymbol}:this.curStock=this.stock},isAwardStock:function(){if(this.checkedTodayRedpacketClosed())return!1;var t=this.curStock,e=this.formatRedpacketData();return Object(s.b)(t.scode||t.c||t.code,t.type||t.m||t.market)&&e&&e.index?!this.getRedbagClickedStatus("hq")&&Object(s.d)(e.index,t):!(!e||!e.stock)&&!this.getRedbagClickedStatus("choose-stock")&&Object(s.d)(e.stock,t)},formatRedpacketData:function(){var t=this,e={};if(this.redpockets&&this.redpockets.length){var o=[];this.redpockets.forEach((function(r){var n=r.stock_code.substring(0,2),i=r.stock_code.substring(2),c=a[n];0==+r.has_awarded&&Number.isInteger(c)&&(Object(s.b)(i,c)?(t.stockType="hq",t.getRedbagClickedStatus("hq")||(e=t.setAwardData(e,"index",i,c,r.timepoint))):(t.stockType="choose-stock",t.getRedbagClickedStatus("choose-stock")||(e=t.setAwardData(e,"stock",i,c,r.timepoint))),o.push({market:c,code:i,timepoint:r.timepoint,notice_type:r.notice_type}))})),o&&o.length&&i.e.setSession("bodong/awardStock",o)}return e},checkedTodayRedpacketClosed:function(){if(void 0!==i.e.store.yyRedpacketCloseToday)return i.e.store.yyRedpacketCloseToday;var t=n()(new Date).format("YYYYMMDD"),e=i.e.getStorage("yy.redpacket.close_today"),o=e&&e[t];return i.e.store.yyRedpacketCloseToday=o,o},getRedbagClickedStatus:function(t){var e=n()().format("YYYYMMDD"),o="";return void 0!==i.e.store.yyRedpacketClicked?o=i.e.store.yyRedpacketClicked:(o=i.e.getStorage("bodong_redbag_clicked"),i.e.store.yyRedpacketClicked=o),o&&o[e]?o[e][t]:null},setAwardData:function(t,e,o,r,n){return t||(t={}),t[e]={code:o,market:r,timepoint:n},t},reportStockClickEvent:function(t){var e="yy.bodong2.selected_".concat(this.otherScreenBrow?"other":"first","screenredpacket_click");i.e.report(e,{yy_public_str1:t.name})},waveActivityEventON:function(){var t=this;i.e.busOn("market-choose.stock.clicked",(function(e){t.curStock.chooseSymbol===e.chooseSymbol&&(t.reportStockClickEvent(e),Object(s.e)(t.stockType),setTimeout((function(){t.show=!1}),300))})),this.$nextTick((function(){u=new c.default(".yy-redpocket-choose",{once:!0,callback:function(e,o){!e||t.browReport||(!t.otherScreenBrow&&l&&clearTimeout(l),i.e.report("yy.bodong2.selected_".concat(t.otherScreenBrow?"other":"first","screenredpacket_brow"),{yy_public_str1:t.curStock.name}),t.browReport=!0)},intersection:{threshold:0}},t),l=setTimeout((function(){t.otherScreenBrow=!0}),1e3)}))}},created:function(){this.initStock(),this.show=this.isAwardStock(),this.show&&this.waveActivityEventON()},beforeDestroy:function(){var t,e,o;i.e.busOff("market-choose.stock.clicked"),null===(t=u)||void 0===t||null===(e=t.observer)||void 0===e||null===(o=e.disconnect)||void 0===o||o.call(e),l&&clearTimeout(l)}},y=o("2877"),p=Object(y.a)(f,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=p.exports},"28c0":function(t,e,o){var r=o("ef4b"),n=o("d9eb"),i=(o("fed2"),o("9051")),c=o("4738"),s=(o.n(c),"mp"===i.e.ENV?n.a:r.a);e.default=s},4738:function(t,e){},5933:function(t,e,o){o.d(e,"a",(function(){return a}));var r=o("fed2");function n(t){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function i(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,s(r.key),r)}}function c(t,e,o){return e&&i(t.prototype,e),o&&i(t,o),Object.defineProperty(t,"prototype",{writable:!1}),t}function s(t){var e=function(t,e){if("object"!==n(t)||null===t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var r=o.call(t,e||"default");if("object"!==n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===n(e)?e:String(e)}var a=function(){function t(e,o,n){(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,t),this.targetSelector="",this.observer=null,this.frozen=!1,this.options=null,this.callback=null,this.ctx=null,this.targetSelector=e,n&&(this.ctx=n.context||n),this.options=Object(r.b)(o)}return c(t,[{key:"threshold",get:function(){return this.options.intersection&&"number"==typeof this.options.intersection.threshold?this.options.intersection.threshold:0}},{key:"initObserver",value:function(){var t=this;if(this.observer&&this.destroyObserver(),!this.frozen){if(this.callback=function(e,o){t.options.callback(e,o),e&&t.options.once&&(t.frozen=!0,t.destroyObserver())},this.callback&&this.options.throttle){var e=(this.options.throttleOptions||{}).leading;this.callback=Object(r.c)(this.callback,this.options.throttle,{leading:function(t){return"both"===e||"visible"===e&&t||"hidden"===e&&!t}})}this.createObserver()}}},{key:"destroyObserver",value:function(){this.observer&&(this.observer.disconnect(),this.observer=null),this.callback&&(this.callback=null)}}]),t}()},d9eb:function(t,e,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function n(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,i(r.key),r)}}function i(t){var e=function(t,e){if("object"!==r(t)||null===t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e||"default");if("object"!==r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===r(e)?e:String(e)}function c(t,e){return(c=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}function s(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var o,r=u(t);if(e){var n=u(this).constructor;o=Reflect.construct(r,arguments,n)}else o=r.apply(this,arguments);return a(this,o)}}function a(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}function u(t){return(u=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}o.d(e,"a",(function(){return l}));var l=function(t){!function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&c(t,e)}(o,t);var e=s(o);function o(t,r,n){var i;return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,o),"string"==typeof(i=e.call(this,t,r,n)).targetSelector&&i.initObserver(),i}return function(t,e,o){e&&n(t.prototype,e),o&&n(t,o),Object.defineProperty(t,"prototype",{writable:!1})}(o,[{key:"interactionOptions",get:function(){var t=this.options.intersection,e=void 0===t?{}:t,o=e.thresholds,r=void 0===o?[0]:o,n=e.initialRatio,i=void 0===n?0:n,c=e.observeAll;return{thresholds:r,initialRatio:i,observeAll:void 0!==c&&c}}},{key:"createObserver",value:function(){var t=this;this.observer=wx.createIntersectionObserver(this.ctx,this.interactionOptions),this.observer.relativeToViewport().observe(this.targetSelector,(function(e){t.callback&&e.intersectionRatio>t.threshold&&t.callback(!0,e)}))}}]),o}(o("5933").a)},ef4b:function(t,e,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function n(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,i(r.key),r)}}function i(t){var e=function(t,e){if("object"!==r(t)||null===t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e||"default");if("object"!==r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===r(e)?e:String(e)}function c(t,e){return(c=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}function s(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}();return function(){var o,r=u(t);if(e){var n=u(this).constructor;o=Reflect.construct(r,arguments,n)}else o=r.apply(this,arguments);return a(this,o)}}function a(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}function u(t){return(u=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}o.d(e,"a",(function(){return l}));var l=function(t){!function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&c(t,e)}(o,t);var e=s(o);function o(t,r,n){var i;return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,o),(i=e.call(this,t,r,n)).el=null,i.oldResult=!1,"string"==typeof t?i.el=document.querySelector(t):t instanceof Element&&(i.el=t),i.el instanceof Element&&i.initObserver(),i}return function(t,e,o){e&&n(t.prototype,e),o&&n(t,o),Object.defineProperty(t,"prototype",{writable:!1})}(o,[{key:"interactionOptions",get:function(){var t=this.options.intersection||{},e=t.root,o=t.rootMargin,r={threshold:this.threshold};return e&&(e instanceof Element||e instanceof Document)&&(r.root=e),o&&"string"==typeof o&&(r.rootMargin=o),r}},{key:"createObserver",value:function(){var t=this;this.oldResult=void 0,"undefined"!=typeof IntersectionObserver&&(this.observer=new IntersectionObserver((function(e){var o=e[0];if(e.length>1){var r=e.find((function(t){return t.isIntersecting}));r&&(o=r)}if(t.callback){var n=o.isIntersecting&&o.intersectionRatio>=t.threshold;if(n===t.oldResult)return;t.oldResult=n,t.callback(n,o)}}),this.interactionOptions),this.ctx?this.ctx.$nextTick((function(){t.observer&&t.observer.observe(t.el)})):this.observer&&this.observer.observe(this.el))}}]),o}(o("5933").a)},fed2:function(t,e,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function n(t){return function(t){if(Array.isArray(t))return i(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return i(t,e);var o=Object.prototype.toString.call(t).slice(8,-1);if("Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o)return Array.from(t);if("Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o))return i(t,e)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function i(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,r=new Array(e);o<e;o++)r[o]=t[o];return r}function c(t){return"function"==typeof t?{callback:t}:t}function s(t,e,o){var r,i,c,s=function(s){for(var a=arguments.length,u=new Array(a>1?a-1:0),l=1;l<a;l++)u[l-1]=arguments[l];if(c=u,!r||s!==i){var f=o||{},y=f.leading;"function"==typeof y&&(y=y(s,i)),(!r||s!==i)&&y&&t.apply(void 0,[s].concat(n(c))),i=s,clearTimeout(r),r=setTimeout((function(){t.apply(void 0,[s].concat(n(c))),r=null}),e)}};return s._clear=function(){clearTimeout(r),r=null},s}function a(t,e){if(t===e)return!0;if("object"===r(t)&&null!==t&&"object"===r(e)&&null!==e){var o=Object.keys(t),n=Object.keys(e);if(o.length!==n.length)return!1;for(var i=0,c=o;i<c.length;i++){var s=c[i];if(!a(t[s],e[s]))return!1}return!0}return!1}o.d(e,"b",(function(){return c})),o.d(e,"c",(function(){return s})),o.d(e,"a",(function(){return a}))}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-wave-redbag/components/redbag-activity/index-create-component",{"/pages/asyncCom/st-wave-redbag/components/redbag-activity/index-create-component":function(t,e,o){o("543d").createComponent(o("2184"))}},[["/pages/asyncCom/st-wave-redbag/components/redbag-activity/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-wave-redbag/components/redbag-activity/index.js'});require("pages/asyncCom/st-wave-redbag/components/redbag-activity/index.js");$gwx1_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_27 || [];
function gz$gwx1_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_27=true;
var x=['./pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_27";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.wxml'] = [$gwx1_XC_27, './pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.wxml'];else __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.wxml'] = $gwx1_XC_27( './pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.wxml' );
	;__wxRoute = "pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.js";define("pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag"],{cc21:function(e,a,n){},ec31:function(e,a,n){n.r(a),n("9051");var t={props:["animation"],data:function(){return{isLite:!0,isMina:!0}}},c=(n("f4e8"),n("2877")),o=Object(c.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"46e55e3a",null);a.default=o.exports},f4e8:function(e,a,n){var t=n("cc21");n.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag-create-component",{"/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag-create-component":function(e,a,n){n("543d").createComponent(n("ec31"))}},[["/pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.js'});require("pages/asyncCom/st-wave-redbag/components/redbag-activity/redbag.js");$gwx1_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_28 || [];
function gz$gwx1_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[4],[[5],[[5],[[5],[[5],[1,'yy-activity-comfirm']],[1,'_div']],[1,'data-v-73588418']],[[2,'?:'],[[2,'=='],[[7],[3,'isLite']],[1,1]],[1,'yy-lite'],[1,'']]]])
Z([[7],[3,'title']])
Z([[7],[3,'desc']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_28=true;
var x=['./pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_28_1()
var l1F=_v()
_(r,l1F)
if(_oz(z,0,e,s,gg)){l1F.wxVkey=1
var a2F=_n('view')
_rz(z,a2F,'class',1,e,s,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,2,e,s,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(a2F,e4F)
if(_oz(z,3,e,s,gg)){e4F.wxVkey=1
}
t3F.wxXCkey=1
e4F.wxXCkey=1
_(l1F,a2F)
}
l1F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_28";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.wxml'] = [$gwx1_XC_28, './pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.wxml'];else __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.wxml'] = $gwx1_XC_28( './pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.wxml' );
	;__wxRoute = "pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.js";define("pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm"],{"785e7":function(e,n,t){t.r(n),t("9051");var a={props:{visible:{type:Boolean,default:!1},title:{type:String,default:""},desc:{type:String,default:""},btnAlways:{type:String,default:"永久关闭"},btnToday:{type:String,default:"仅今日关闭"},btnCancel:{type:String,default:"取消"}},data:function(){return{isLite:!0}},methods:{handleHide:function(){this.$emit("close")},handleTodayClose:function(){this.$emit("closeToday")},handleCloseAlways:function(){this.$emit("closeAlways")}}},o=(t("cf84"),t("2877")),s=Object(o.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"73588418",null);n.default=s.exports},cf84:function(e,n,t){var a=t("d5f2");t.n(a).a},d5f2:function(e,n,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm-create-component",{"/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm-create-component":function(e,n,t){t("543d").createComponent(t("785e7"))}},[["/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.js'});require("pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm.js");$gwx1_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_29 || [];
function gz$gwx1_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowRedBagAnimate']])
Z([3,'animate-container _div data-v-65f24bf0'])
Z([[7],[3,'animationOver']])
Z([[2,'!'],[[7],[3,'bdongShow']]])
Z([[7],[3,'lottieShow']])
Z([1,true])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'redbag-lottie-animate data-v-65f24bf0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^complete']],[[4],[[5],[[4],[[5],[1,'lottieComplete']]]]]]]]])
Z([1,632])
Z([[7],[3,'lottieJson']])
Z([3,'27873d6c-1'])
Z([1,390])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z([3,'data-v-65f24bf0'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleHide']]]]]]]],[[4],[[5],[[5],[1,'^closeToday']],[[4],[[5],[[4],[[5],[1,'handleTodayClose']]]]]]]],[[4],[[5],[[5],[1,'^closeAlways']],[[4],[[5],[[4],[[5],[1,'handleAlwaysClose']]]]]]]]])
Z([3,'是否永久关闭自选页红包功能'])
Z([3,'关闭红包'])
Z([[7],[3,'isShowClosePopup']])
Z([3,'27873d6c-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_29=true;
var x=['./pages/asyncCom/st-wave-redbag/components/redbag-animate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_29_1()
var o6F=_v()
_(r,o6F)
if(_oz(z,0,e,s,gg)){o6F.wxVkey=1
var x7F=_n('view')
_rz(z,x7F,'class',1,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,2,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,3,e,s,gg)){f9F.wxVkey=1
}
else{f9F.wxVkey=2
var c0F=_v()
_(f9F,c0F)
if(_oz(z,4,e,s,gg)){c0F.wxVkey=1
var hAG=_mz(z,'animation',['autoplay',5,'bind:__l',1,'bind:complete',2,'class',3,'data-event-opts',4,'height',5,'path',6,'vueId',7,'width',8],[],e,s,gg)
_(c0F,hAG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
}
var oBG=_mz(z,'close-confirm',['bind:__l',14,'bind:close',1,'bind:closeAlways',2,'bind:closeToday',3,'class',4,'data-event-opts',5,'desc',6,'title',7,'visible',8,'vueId',9],[],e,s,gg)
_(x7F,oBG)
o8F.wxXCkey=1
f9F.wxXCkey=1
f9F.wxXCkey=3
_(o6F,x7F)
}
o6F.wxXCkey=1
o6F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_29";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/index.wxml'] = [$gwx1_XC_29, './pages/asyncCom/st-wave-redbag/components/redbag-animate/index.wxml'];else __wxAppCode__['pages/asyncCom/st-wave-redbag/components/redbag-animate/index.wxml'] = $gwx1_XC_29( './pages/asyncCom/st-wave-redbag/components/redbag-animate/index.wxml' );
	;__wxRoute = "pages/asyncCom/st-wave-redbag/components/redbag-animate/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-wave-redbag/components/redbag-animate/index.js";define("pages/asyncCom/st-wave-redbag/components/redbag-animate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-wave-redbag/components/redbag-animate/index"],{"8c9f":function(t,e,o){},"958d":function(t,e,o){var a=o("8c9f");o.n(a).a},bf50:function(t,e,o){o.r(e);var a=o("a34a"),n=o.n(a),i=o("5a0c"),r=o.n(i),s=o("7f18"),c=o("6754"),d=o("9051"),u=o("c73c"),l=o.n(u);function p(t){return(p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function g(t,e,o){return(e=function(t){var e=function(t,e){if("object"!==p(t)||null===t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var a=o.call(t,e||"default");if("object"!==p(a))return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===p(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function m(t,e,o,a,n,i,r){try{var s=t[i](r),c=s.value}catch(t){return void o(t)}s.done?e(c):Promise.resolve(c).then(a,n)}function f(t){return function(){var e=this,o=arguments;return new Promise((function(a,n){var i=t.apply(e,o);function r(t){m(i,a,n,r,s,"next",t)}function s(t){m(i,a,n,r,s,"throw",t)}r(void 0)}))}}var h,b={};h=o("5684");var y=l()().env,w=y.IS_PCWEIXIN,v=y.IS_LITE_MODE,S=r()(new Date).format("YYYYMMDD"),k=d.e.getStorage("yy.redpacket.close_today"),P=!k||k&&!k[S],x="",_="",C="";x="https://st.gtimg.com/design/00260086bf638a83d399f80a80f1f22a.png",_="https://st.gtimg.com/design/3db3d3bc5108022569f380420fb691bd.png",C="https://st.gtimg.com/design/1fa7aa04e7af962036c36e8909f76c86.json";var A={},D="market-updateSetting",B="market-getPointPosition",I="market-getPointPositionResult",Y="market-getPointPositionResult_chooseIndex",R="bodong_redbag_brow_flag",O=0,T={name:"RedbagAnimate",components:{CloseConfirm:function(){o.e("/pages/asyncCom/st-wave-redbag/components/redbag-animate/close-confirm").then(function(){return resolve(o("785e7"))}.bind(null,o)).catch(o.oe)},Animation:function(){Promise.all([o.e("pages/common/common/vendor"),o.e("pages/common/lottie")]).then(function(){return resolve(o("3d47"))}.bind(null,o)).catch(o.oe)}},props:{userinfo:{type:Object,default:function(){}},width:{type:Number,default:0},height:{type:Number,default:0},options:{type:Object,default:function(){}},stockType:{type:String,default:""},stockName:{type:String,default:""},from:{type:String,default:""}},data:function(){return{redbagIcon:x,redbagClose:_,lottieJson:C,ratio:1,redbagParams:{},redBagAnimate:null,canvasData:{},imgPosition:null,scode:"0",redPocketTicket:"",bdongShow:!0,lottieShow:!1,clickAreaShow:!1,isShowCloseBtnStat:!1,isShowRedBagAnimate:P,isShowClosePopup:!1,animationOver:!1,outerStyle:"translateY(-46rpx)",ballStyle:"translateX(-46rpx)",redPointStyleX:"-20px",redPointStyleY:"-20px"}},mounted:function(){var t=this;return f(n.a.mark((function e(){var o,a,i,r,c,u,l,p,g;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(A=d.e.getCurRouteInfo().query,t.isShowRedBagAnimate){e.next=3;break}return e.abrupt("return");case 3:if(a=(o=A).point,i=o.trend,r=o.scode,o.type,c=o.market,u=o.guide,l=c,(p=Object(s.a)(r,l))&&(t.redbagParams=p,Object(s.f)(r,l)),!u){e.next=10;break}return t.isShowRedBagAnimate=!1,e.abrupt("return");case 10:a||i||p||"chooseIndex"===t.from?(!a&&t.redbagParams&&t.redbagParams.timepoint?t.point=t.redbagParams.timepoint:t.point=a,g="chooseIndex"===t.from?Y:I,t.trend=i||"down",d.e.busOff(g,t.setPointPosition),d.e.busOn(g,t.setPointPosition),d.e.busOff(D,t.updateSetting),d.e.busOn(D,t.updateSetting),t.eventName=g,t.getPointPosition()):t.isShowRedBagAnimate=!1;case 11:case"end":return e.stop()}}),e)})))()},methods:{getPointPosition:function(){var t=this;setTimeout((function(){var e;d.e.busEmit(B,{time:null===(e=t.point)||void 0===e?void 0:e.slice(-4),trend:t.trend})}),300)},setPointPosition:function(t){var e="try later"===t;if(e&&O<3)return O+=1,void this.getPointPosition();this.targetPointData={x:e?130:t.x*this.ratio,y:e?180:t.y*this.ratio},this.playMp()},updateSetting:function(){this.getPointPosition()},goto:function(){var t,e=this.redPocketTicket,o=A,a=o.stat_data,n=o.stat,i=o.notice_type,r=a||n||b.stat_data||b.stat,c=b.usertype,d=void 0===c?"":c,u="chooseIndex"===this.from?"yy.bodong.bigcard_hotstock_click":"YY.bodong.kline_click";this.postStatData(u);var l=Object(s.b)(this.stockType)?"marketswing":"selfswing";i&&(l=i),null!==(t=this.redbagParams)&&void 0!==t&&t.notice_type&&(l=this.redbagParams.notice_type),setTimeout((function(){var t="https://zqact.tenpay.com/activity/page/activityForward/#/?key=bodongredbag&notice_type=".concat(l,"&stat_data=").concat(r,"&lite=").concat(v?1:0);e&&(t="".concat(t,"&redpocket_ticket=").concat(e)),"newuser"===d&&(t="".concat(t,"&usertype=newuser")),wx.navigateTo({url:"/pages/act/webview/main?url=".concat(encodeURIComponent(t))})}),100)},postStatData:function(t,e){var o=this.stockName,a=d.e.getCurRouteInfo().query.trend,n=d.e.getCurRouteInfo().query.vtoolsid;try{e&&"undefined"===n&&(n=JSON.parse(e).graypolicyId)}catch(t){n=n||""}var i=n?"".concat(o,"-").concat(a,"-").concat(n):"".concat(o,"-").concat(a);e?d.e.report(t,{yy_public_str1:i,report_info:JSON.parse(e)}):d.e.report(t,{yy_public_str1:i})},checkShowClose:function(){var t=this;return f(n.a.mark((function e(){var o,a,i,r,s,c,d,u,l;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=(o=A).stat_data,i=o.stat,r=o.act_flow_id,(s=a||i)&&"stk-wave"!==r){e.next=6;break}t.isShowCloseBtnStat=!0,e.next=12;break;case 6:return e.next=8,h.get({appid:"act",schemaid:"wave_redbag_stock",schemakey:"f07077f5eeaf41bda9f9219c4f601393"});case 8:c=e.sent,d=c.data,200==+c.code?(u=d[0]||{},l=u.stat_data,t.isShowCloseBtnStat=-1===l.indexOf(s)):t.isShowCloseBtnStat=!0;case 12:case"end":return e.stop()}}),e)})))()},playH5:function(){var t=this;return f(n.a.mark((function e(){var o,a,i,c,u,l,p,g,m,f,h,b,y,w,v,S,k,P,D,B,I;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((o=document.getElementById("target"))&&o.getContext){e.next=4;break}return t.isShowRedBagAnimate=!1,e.abrupt("return");case 4:if(a=o.getContext("2d"),i={cWidth:t.width*t.ratio,cHeight:t.height*t.ratio,lWidth:document.body.clientWidth*t.ratio},c={width:367,aspect:1},u={width:40,aspect:1},l="chooseIndex"!==t.from?_:"",g=(p=A).scode,m=p.redpocket_ticket,f=p.report_info,b=(h=A).invite_code,y=h.drawnsign,w=h.act_flow_id,v=t.point,t.scode=g,t.redPocketTicket=m,S=t.options.isTrading,k=t.options.options,P=k.setting,D=k.layout,P.layout=D,B=r()().format("YYYYMMDD"),t.isShowCloseBtnStat="stk_wave"===w,"chooseIndex"!==t.from&&!Object(s.c)(v)){e.next=27;break}return e.next=22,t.checkShowClose();case 22:t.redBagAnimate=new RED_BAG_ANIMATE({ctx:a,canvasData:i,imgData:c,imgSrc:x,closeData:u,closeSrc:l,targetPointData:t.targetPointData,insertThis:t,isShowCloseBtnStat:t.isShowCloseBtnStat,setting:P}),d.e.getStorage("redbagAnimate")===B||b||y?(t.redBagAnimate.start("img",S),t.setRedbagClickArea()):(d.e.setStorage("redbagAnimate",B),t.anim=lottie.loadAnimation({container:document.getElementById("bdong-animate"),renderer:"svg",loop:!1,path:C}),t.anim.addEventListener("complete",(function(){t.bdongShow=!1,t.redBagAnimate.start("all",S),t.setRedbagClickArea()}))),d.e.getStorage(R)||(d.e.setStorage(R),I="chooseIndex"===t.from?"yy.bodong.bigcard_hotstock_brow":"YY.bodong.kline_brow",f?t.postStatData(I,f):t.postStatData(I)),e.next=28;break;case 27:t.bdongShow=!1;case 28:case"end":return e.stop()}}),e)})))()},setRedbagClickArea:function(){var t=this;this.clickAreaShow=!0,this.$nextTick((function(){var e=document.getElementsByClassName("redbag-click")[0];if(null!=e&&e.style){var o=(t.isShowCloseBtnStat?t.redBagAnimate.imgClosePosition.height:0)+15;if(e.style.top="".concat((t.redBagAnimate.endImgPosition.y-o)/t.redBagAnimate.ratio,"px"),e.style.left="".concat(t.redBagAnimate.endImgPosition.x/t.redBagAnimate.ratio,"px"),w){var a=t.redBagAnimate.endImgPosition.y-o,n=Math.max(a/t.redBagAnimate.ratio,0),i=document.getElementsByClassName("close-btn")[0];e.style.top="".concat(n,"px"),e.style.width="60px",e.style.height="80px",null!=i&&i.style&&(i.style.width="26px",i.style.height="30px")}}}))},playMp:function(){var t=this;return f(n.a.mark((function e(){var o,a,i,c,u,l,p,g;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.point,i=(a=A).scode,c=a.redpocket_ticket,u=a.report_info,l=a.invite_code,a.act_flow_id,t.scode=i,t.redPocketTicket=c,p=r()().format("YYYYMMDD"),!Object(s.c)(o)){e.next=14;break}return e.next=8,t.checkShowClose();case 8:g="chooseIndex"===t.from?"yy.bodong.bigcard_hotstock_brow":"YY.bodong.kline_brow",u?t.postStatData(g,u):t.postStatData(g),+(d.e.getStorage("redbagAnimate")||0)==+p||l?t.setRedbagClickAreaMp():(d.e.setStorage("redbagAnimate",p),t.lottieShow=!0),e.next=15;break;case 14:t.isShowRedBagAnimate=!1;case 15:case"end":return e.stop()}}),e)})))()},lottieComplete:function(){var t=this;setTimeout((function(){t.bdongShow=!1,t.setRedbagClickAreaMp(!0)}),100)},setRedbagClickAreaMp:function(t){var e=this;void 0===this.targetPointData.x||void 0===this.targetPointData.y||this.$nextTick((function(){var o=0,a=0;o=e.targetPointData.y<=50?e.targetPointData.y+30:e.targetPointData.y-30,a=e.targetPointData.x<=10?e.targetPointData.x+5:e.targetPointData.x>e.width-20?e.targetPointData.x-20:e.targetPointData.x-10,t?(e.$scope.animate(".bdong-logo",[{translateY:130},{translateY:o,ease:"ease-in"}],400),e.$scope.animate(".redbag-wrap",[{translateX:180},{translateX:a,ease:"ease-out"}],400),setTimeout((function(){e.animationOver=!0}),500)):(e.outerStyle="translateY(".concat(o,"px) !important"),e.ballStyle="translateX(".concat(a,"px) !important"),e.bdongShow=!1,e.animationOver=!0),e.redPointStyleY="".concat(e.targetPointData.y-1,"px"),e.redPointStyleX="".concat(e.targetPointData.x-1,"px")}))},clickClose:function(){this.isShowClosePopup=!0,d.e.report("yy.bodong2.kline_closepopup_close")},handleTodayClose:function(){var t=this;return f(n.a.mark((function e(){return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:d.e.report("yy.bodong2.kline_closepopup_closetoday"),t.isShowClosePopup=!1,t.isShowRedBagAnimate=!1,d.e.setStorage("yy.redpacket.close_today",g({},S,1));case 4:case"end":return e.stop()}}),e)})))()},handleAlwaysClose:function(){var t=this;return f(n.a.mark((function e(){return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return d.e.report("yy.bodong2.kline_closepopup_closebtn"),e.prev=1,e.next=4,c.a.changeQouteBodong();case 4:t.isShowClosePopup=!1,t.isShowRedBagAnimate=!1,d.e.setStorage("yy.redpacket.close_today",g({},S,1)),e.next=13;break;case 9:e.prev=9,e.t0=e.catch(1),t.isShowClosePopup=!1,t.isShowRedBagAnimate=!1;case 13:case"end":return e.stop()}}),e,null,[[1,9]])})))()},handleHide:function(){this.isShowClosePopup=!1,d.e.report("yy.bodong2.kline_closepopup_cancelbtn")}},beforeDestroy:function(){this.eventName&&d.e.busOff(this.eventName,this.setPointPosition),d.e.busOff(D,this.updateSetting)}},M=(o("958d"),o("2877")),N=Object(M.a)(T,(function(){this.$createElement;this._self._c}),[],!1,null,"65f24bf0",null);e.default=N.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-wave-redbag/components/redbag-animate/index-create-component",{"/pages/asyncCom/st-wave-redbag/components/redbag-animate/index-create-component":function(t,e,o){o("543d").createComponent(o("bf50"))}},[["/pages/asyncCom/st-wave-redbag/components/redbag-animate/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-wave-redbag/components/redbag-animate/index.js'});require("pages/asyncCom/st-wave-redbag/components/redbag-animate/index.js");$gwx1_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_30 || [];
function gz$gwx1_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'growth-bulletin-wrapper _div data-v-430d59c7'])
Z([[2,'&&'],[[7],[3,'visible']],[[7],[3,'showAdv']]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[3])
Z([3,'data-v-430d59c7'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'handleBarClick']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'closeBarClose']]]]]]]]])
Z([[7],[3,'isCarouselType']])
Z([[7],[3,'isLite']])
Z([[7],[3,'showBulletinList']])
Z([3,'ddec877e-1'])
Z([[7],[3,'isRestTypeDialog']])
Z(z[2])
Z(z[3])
Z([3,'data-v-430d59c7 vue-ref'])
Z([[7],[3,'noticeContent']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'restDialog'])
Z(z[8])
Z([[7],[3,'noticeData']])
Z([[7],[3,'noticeTitle']])
Z([[7],[3,'showDialog']])
Z([3,'ddec877e-2'])
Z([[4],[[5],[1,'default']]])
Z(z[2])
Z([3,'scoped-ref'])
Z([[2,'&&'],[[7],[3,'noticeData']],[[7],[3,'showDialog']]])
Z([[2,'!'],[[7],[3,'isRestTypeDialog']]])
Z(z[2])
Z(z[3])
Z(z[14])
Z(z[15])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([3,'otherDialog'])
Z(z[20])
Z(z[21])
Z([3,'ddec877e-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_30=true;
var x=['./pages/asyncCom/stock-base-marquee/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_30_1()
var oDG=_n('view')
_rz(z,oDG,'class',0,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,1,e,s,gg)){lEG.wxVkey=1
var tGG=_mz(z,'bulletin-bar',['bind:__l',2,'bind:click',1,'bind:close',2,'class',3,'data-event-opts',4,'isCarouselType',5,'isLite',6,'showList',7,'vueId',8],[],e,s,gg)
_(lEG,tGG)
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,11,e,s,gg)){aFG.wxVkey=1
var eHG=_mz(z,'rest-notice-dialog',['bind:__l',12,'bind:input',1,'class',2,'content',3,'data-event-opts',4,'data-ref',5,'isLite',6,'restDetailData',7,'title',8,'value',9,'vueId',10,'vueSlots',11],[],e,s,gg)
var bIG=_n('slot')
_(eHG,bIG)
var oJG=_mz(z,'scoped-slots-default',['bind:__l',24,'class',1,'isDialogShow',2],[],e,s,gg)
_(eHG,oJG)
_(aFG,eHG)
}
else{aFG.wxVkey=2
var xKG=_v()
_(aFG,xKG)
if(_oz(z,27,e,s,gg)){xKG.wxVkey=1
var oLG=_mz(z,'other-notice-dialog',['bind:__l',28,'bind:input',1,'class',2,'content',3,'data-event-opts',4,'data-ref',5,'title',6,'value',7,'vueId',8],[],e,s,gg)
_(xKG,oLG)
}
xKG.wxXCkey=1
xKG.wxXCkey=3
}
lEG.wxXCkey=1
lEG.wxXCkey=3
aFG.wxXCkey=1
aFG.wxXCkey=3
aFG.wxXCkey=3
_(r,oDG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_30";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/Index.wxml'] = [$gwx1_XC_30, './pages/asyncCom/stock-base-marquee/Index.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/Index.wxml'] = $gwx1_XC_30( './pages/asyncCom/stock-base-marquee/Index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/Index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/Index.js";define("pages/asyncCom/stock-base-marquee/Index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/Index"],{"8aa6":function(t,e,i){i.r(e);var n=i("66fd"),o=i("199f"),a=(i("cc3b"),i("9051")),r=i("5f03"),l=i("1aa6"),s=i("56ef");function c(t){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function u(t,e,i){return(e=function(t){var e=function(t,e){if("object"!==c(t)||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var n=i.call(t,e||"default");if("object"!==c(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===c(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function d(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var i=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=i){var n,o,a,r,l=[],s=!0,c=!1;try{if(a=(i=i.call(t)).next,0===e){if(Object(i)!==i)return;s=!1}else for(;!(s=(n=a.call(i)).done)&&(l.push(n.value),l.length!==e);s=!0);}catch(t){c=!0,o=t}finally{try{if(!s&&null!=i.return&&(r=i.return(),Object(r)!==r))return}finally{if(c)throw o}}return l}}(t,e)||function(t,e){if(t){if("string"==typeof t)return h(t,e);var i=Object.prototype.toString.call(t).slice(8,-1);if("Object"===i&&t.constructor&&(i=t.constructor.name),"Map"===i||"Set"===i)return Array.from(t);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return h(t,e)}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function h(t,e){(null==e||e>t.length)&&(e=t.length);for(var i=0,n=new Array(e);i<e;i++)n[i]=t[i];return n}var v=function(){i.e("/pages/asyncCom/stock-base-marquee/components/restNoticeDialog").then(function(){return resolve(i("d7c0"))}.bind(null,i)).catch(i.oe)},f=function(){i.e("/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog").then(function(){return resolve(i("0963"))}.bind(null,i)).catch(i.oe)},p=Object(o.a)().formatNoticeList,m={components:{BulletinBar:function(){i.e("/pages/asyncCom/stock-base-marquee/components/bulletinBar").then(function(){return resolve(i("e82f"))}.bind(null,i)).catch(i.oe)},RestNoticeDialog:v,OtherNoticeDialog:f},props:{premote:{type:Object,default:function(){return{}}},skin:{type:String,default:"white"}},inject:["stockBridge"],data:function(){return{currPath:"",dataReady:!1,showBulletinText:"",noticeData:null,noticeTitle:"",noticeContent:"",showDialog:!1,noticeLink:"",noticeId:"",advInfo:[],advConfig:null,premoteNew:null,showAdv:!1,isLite:!0}},computed:{visible:function(){return this.dataReady&&this.showBulletinList.length>0},isRestTypeDialog:function(){return(this.noticeData||[]).length>0},showBulletinList:function(){var t;return null===(t=this.advInfo)||void 0===t?void 0:t.map((function(t){return{text:t.bulletinText,icon:t.rest_notice_detail&&t.rest_notice_detail.length>0||t.text}}))},isCarouselType:function(){var t;return this.advInfo.length>1&&(null===(t=this.advInfo)||void 0===t?void 0:t[0].ad_type)===s.a.stockdetail}},watch:{premote:{immediate:!0,deep:!0,handler:function(t){var e=this;t&&this.$nextTick((function(){var i,n;e.isLite=["mpwzq","wzqlight"].includes("mpwzq"),e.currPath=e.getPagePath(),e.premoteNew=t,t.ad_list&&t.ad_list.length>0&&(e.advConfig=t.ad_list[0]),e.advInfo=null===(i=e.advConfig)||void 0===i||null===(n=i.ext_properties)||void 0===n?void 0:n.horse_lamps,e.advInfo=p(e.advInfo,e.$parent.symbol||"")||[],e.dataReady=!0}))}},advInfo:{handler:function(){this.updateCurNoticeData(0)},immediate:!0},visible:{immediate:!0,deep:!0,handler:function(t){this.showAdv=t,t&&(this.reportShow(),this.emitEvent("show_marquee"))}},$route:{handler:function(){this.$el.remove()},deep:!0}},methods:{getDeliveryHandle:function(){return this.$parent},updateCurNoticeData:function(){var t,e,i,n,o,a,r,l,s,c,u,d,h,v,f=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.showBulletinText=null===(t=this.advInfo)||void 0===t||null===(e=t[f])||void 0===e?void 0:e.bulletinText,this.noticeData=null===(i=this.advInfo)||void 0===i||null===(n=i[f])||void 0===n?void 0:n.rest_notice_detail,this.noticeTitle=(null===(o=this.advInfo)||void 0===o||null===(a=o[f])||void 0===a?void 0:a.notice_name)||(null===(r=this.advInfo)||void 0===r||null===(l=r[f])||void 0===l?void 0:l.name),this.noticeContent=null===(s=this.advInfo)||void 0===s||null===(c=s[f])||void 0===c?void 0:c.text,this.noticeLink=null===(u=this.advInfo)||void 0===u||null===(d=u[f])||void 0===d?void 0:d.link,this.noticeId=null===(h=this.advInfo)||void 0===h||null===(v=h[f])||void 0===v?void 0:v.id},reportShow:function(){var t=this.getDeliveryHandle(),e=(null==t?void 0:t.deliveryFormatStatName(this.premoteNew,"brow"))||"yy.global.marquee_brow";null==t||t.deliveryReportMta(t,this.premoteNew,e),null==t||t.reportQianjiGo(t,this.advConfig.dp_ctx,"show")},closeAdv:function(){var t=this.getDeliveryHandle(),e=(null==t?void 0:t.deliveryFormatStatName(this.premoteNew,"close"))||"yy.global.marquee_close";null==t||t.deliveryReportMta(t,this.premoteNew,e),null==t||t.reportQianjiGo(t,this.advConfig.dp_ctx,"close",{sub_id:"".concat(this.noticeId),symbol:this.$parent.symbol})},clickAdv:function(){var t=this.getDeliveryHandle(),e=(null==t?void 0:t.deliveryFormatStatName(this.premoteNew,"click"))||"yy.global.marquee_click";null==t||t.deliveryReportMta(t,this.premoteNew,e),null==t||t.reportQianjiGo(t,this.advConfig.dp_ctx,"click")},getPagePath:function(){return this.stockBridge.getCurRouteInfo().path},emitEvent:function(t){var e=this;this.$nextTick((function(){var i,n;null===(i=e.stockBridge)||void 0===i||i.busEmit("growth-yy.activity.adv.event",{data:{type:t},path:e.getPagePath()}),null===(n=e.stockBridge)||void 0===n||n.busEmit(a.f.COMMON_MARQUEE_EVENT,{data:{type:t},path:e.getPagePath()})}))},closeBarClose:function(t){this.updateCurNoticeData(t),this.closeAdv(),this.showAdv=!1,this.emitEvent("close_marquee")},handleBarClick:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(this.clickAdv(),this.updateCurNoticeData(t),this.noticeLink&&this.noticeLink.startsWith("stockdetail"))this.handleStockDetailJump(this.noticeLink);else{if(!this.isRestTypeDialog&&!this.noticeContent)return;if(["stock","wzqlight"].includes("mpwzq"))return void this.showDialogH5();this.showDialog=!0}},handleStockDetailJump:function(t){var e=t.split("?")[1],i={};if(e&&e.split("&").forEach((function(t){var e=d(t.split("="),2),n=e[0],o=e[1];i[n]=o})),i.symbol){var n=i.symbol;delete i.symbol;var o=Object(l.y)(n),a=o.market,s=o.scode;Object(r.b)(u({name:"stockdetail"},"query",u({market:a},"scode",s)))}},showDialogH5:function(){var t;t=this.isRestTypeDialog?new(n.default.extend(v))({el:document.createElement("div"),propsData:{title:this.noticeTitle,content:this.noticeContent,restDetailData:this.noticeData,isLite:this.isLite,value:!0,stockBridge:this.stockBridge}}):new(n.default.extend(f))({el:document.createElement("div"),propsData:{title:this.noticeTitle,content:this.noticeContent,value:!0}}),document.body.appendChild(t.$el)}}},y=i("2877"),g=Object(y.a)(m,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e){t.showDialog=e},t.e1=function(e){t.showDialog=e}),"augmented"===t.$scope.data.scopedSlotsCompiler&&t.$setScopedSlotsParams("default",{isDialogShow:t.noticeData&&t.showDialog})}),[],!1,null,"430d59c7",null);e.default=g.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/Index-create-component",{"/pages/asyncCom/stock-base-marquee/Index-create-component":function(t,e,i){i("543d").createComponent(i("8aa6"))}},[["/pages/asyncCom/stock-base-marquee/Index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/Index.js'});require("pages/asyncCom/stock-base-marquee/Index.js");$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-438af62e']],[1,'bulletin-content']],[[2,'?:'],[[7],[3,'isLite']],[1,''],[1,'blue']]]])
Z([[7],[3,'skin']])
Z([[2,'!'],[[7],[3,'isCarouselType']]])
Z([3,'__e'])
Z([3,'content-item _div data-v-438af62e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickHandle']],[[4],[[5],[1,0]]]]]]]]]]])
Z([[6],[[6],[[7],[3,'showList']],[1,0]],[3,'icon']])
Z([3,'__l'])
Z(z[4])
Z(z[4])
Z([3,'data-v-438af62e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'clickHandle']]]]]]]],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'changeHandle']]]]]]]]])
Z([[7],[3,'isLite']])
Z([[7],[3,'showList']])
Z(z[2])
Z([3,'15428c36-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./pages/asyncCom/stock-base-marquee/components/bulletinBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var cNG=_v()
_(r,cNG)
if(_oz(z,0,e,s,gg)){cNG.wxVkey=1
var hOG=_mz(z,'view',['class',1,'skin',1],[],e,s,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,3,e,s,gg)){oPG.wxVkey=1
var cQG=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,7,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
_(oPG,cQG)
}
else{oPG.wxVkey=2
var lSG=_mz(z,'bar-swiper',['bind:__l',8,'bind:change',1,'bind:click',2,'class',3,'data-event-opts',4,'isLite',5,'list',6,'skin',7,'vueId',8],[],e,s,gg)
_(oPG,lSG)
}
oPG.wxXCkey=1
oPG.wxXCkey=3
_(cNG,hOG)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBar.wxml'] = [$gwx1_XC_31, './pages/asyncCom/stock-base-marquee/components/bulletinBar.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBar.wxml'] = $gwx1_XC_31( './pages/asyncCom/stock-base-marquee/components/bulletinBar.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/bulletinBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/bulletinBar.js";define("pages/asyncCom/stock-base-marquee/components/bulletinBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/bulletinBar"],{7706:function(e,n,t){var o=t("f5f7");t.n(o).a},e82f:function(e,n,t){t.r(n);var o={props:{isCarouselType:{type:Boolean,default:!1},skin:{type:String,default:"white"},platform:{type:String,default:"lite"},isLite:{type:Boolean,default:!0},showList:{type:Array,require:!0}},components:{BarSwiper:function(){t.e("/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp").then(function(){return resolve(t("1026"))}.bind(null,t)).catch(t.oe)}},data:function(){return{visible:!0,curIndex:0}},methods:{closeHandle:function(){this.visible=!1,this.$emit("close",this.curIndex)},clickHandle:function(e){this.$emit("click",e||0)},changeHandle:function(e){this.curIndex=e}}},a=(t("7706"),t("2877")),s=Object(a.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"438af62e",null);n.default=s.exports},f5f7:function(e,n,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/bulletinBar-create-component",{"/pages/asyncCom/stock-base-marquee/components/bulletinBar-create-component":function(e,n,t){t("543d").createComponent(t("e82f"))}},[["/pages/asyncCom/stock-base-marquee/components/bulletinBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/bulletinBar.js'});require("pages/asyncCom/stock-base-marquee/components/bulletinBar.js");$gwx1_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_32 || [];
function gz$gwx1_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'__e'])
Z(z[0])
Z([3,'swiper-container data-v-306f9530'])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeBulletItem']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,3000])
Z(z[0])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[1])
Z([3,'swiper-item data-v-306f9530'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleClick']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_32=true;
var x=['./pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_32_1()
var tUG=_mz(z,'swiper',['autoplay',0,'bindchange',1,'circular',1,'class',2,'data-event-opts',3,'interval',4,'vertical',5],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_mz(z,'swiper-item',['bindtap',10,'class',1,'data-event-opts',2],[],xYG,oXG,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,13,xYG,oXG,gg)){h3G.wxVkey=1
}
h3G.wxXCkey=1
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=2
_2z(z,9,bWG,e,s,gg,eVG,'item','index','')
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_32";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.wxml'] = [$gwx1_XC_32, './pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.wxml'] = $gwx1_XC_32( './pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.js";define("pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp"],{1026:function(e,n,t){t.r(n);var a={name:"bar-swiper",props:{list:{type:Array,default:function(){return[]}},skin:{type:String,default:"white"},isLite:{type:Boolean,default:!0}},methods:{changeBulletItem:function(e){var n,t=(null==e||null===(n=e.detail)||void 0===n?void 0:n.current)||0;this.$emit("change",t)},handleClick:function(e){this.$emit("click",e)}}},o=(t("73a7"),t("2877")),c=Object(o.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"306f9530",null);n.default=c.exports},"119e":function(e,n,t){},"73a7":function(e,n,t){var a=t("119e");t.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp-create-component",{"/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp-create-component":function(e,n,t){t("543d").createComponent(t("1026"))}},[["/pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.js'});require("pages/asyncCom/stock-base-marquee/components/bulletinBarSwiper/mp.js");$gwx1_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_33 || [];
function gz$gwx1_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_33=true;
var x=['./pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_33";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'] = [$gwx1_XC_33, './pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'] = $gwx1_XC_33( './pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/dialogAdv";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/dialogAdv.js";define("pages/asyncCom/stock-base-marquee/components/dialogAdv.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/dialogAdv"],{"0e62":function(e,t,o){var n=o("f61b");o.n(n).a},b272:function(e,t,o){o.r(t);var n=o("9051"),i={name:"detailDialog",props:{premote:{type:Object,default:function(){return{}}},isShow:{type:Boolean,default:!1}},inject:["stockBridge"],data:function(){return{premoteNew:{},advConfig:{},advPicInfo:{},advTextInfo:{},advContainer:""}},computed:{showAdv:function(){var e,t;return(null===(e=this.advPicInfo)||void 0===e?void 0:e.ad_pic)&&(null===(t=this.advTextInfo)||void 0===t?void 0:t.main_text)}},watch:{premote:{immediate:!0,handler:function(e){if(e&&(this.premoteNew=e,e.ad_list&&e.ad_list.length>0))try{var t;this.advConfig=e.ad_list[0];var o=this.getCurParent();this.advPicInfo=o.deliveryFormatPic(this.premoteNew),this.advTextInfo=o.deliveryFormatText(this.premoteNew);var i=this.premoteNew.component_info;i=JSON.parse(i||"{}"),this.advContainer=i.position_name,null===(t=this.stockBridge)||void 0===t||t.busOn(n.f.COMMON_MARQUEE_EVENT,this.advShowHandle)}catch(e){}}},isShow:function(e){e&&this.reportShow()}},methods:{getCurParent:function(){var e,t;return[n.a.WZQ,n.a.WZQ_LITE].includes(null===(e=this.stockBridge)||void 0===e?void 0:e.ENV)?this:null===(t=this.$parent)||void 0===t?void 0:t.$parent},reportShow:function(){var e=this.getCurParent(),t=(null==e?void 0:e.deliveryFormatStatName(this.premoteNew,"brow"))||"yy.marquee.adv_show";null==e||e.deliveryReportMta(e,this.premoteNew,t),null==e||e.reportQianjiGo(e,this.advConfig.dp_ctx,"show")},clickAdv:function(){var e=this.getCurParent(),t=(null==e?void 0:e.deliveryFormatStatName(this.premoteNew,"click"))||"yy.global.marquee_click";null==e||e.deliveryReportMta(e,this.premoteNew,t),null==e||e.reportQianjiGo(e,this.advConfig.dp_ctx,"click"),null==e||e.deliveryDoJump(this.$parent,this.premoteNew)},advShowHandle:function(e){var t,o=this;"restNoticeDialogShow"===(null==e||null===(t=e.data)||void 0===t?void 0:t.type)&&this.$nextTick((function(){var e,t=document.querySelector(o.advContainer);0===(null==t||null===(e=t.children)||void 0===e?void 0:e.length)&&t&&t.insertAdjacentElement("beforeend",o.$el)}))}}},a=(o("0e62"),o("2877")),r=Object(a.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"1033e96a",null);t.default=r.exports},f61b:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component",{"/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component":function(e,t,o){o("543d").createComponent(o("b272"))}},[["/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/dialogAdv.js'});require("pages/asyncCom/stock-base-marquee/components/dialogAdv.js");$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'swiper-wrapper _div data-v-43f3857b'])
Z([[2,'>'],[[6],[[7],[3,'restNoticeData']],[3,'length']],[1,1]])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-43f3857b'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^switchTab']],[[4],[[5],[[4],[[5],[1,'marketSwitchTab']]]]]]]]])
Z([[7],[3,'isLite']])
Z([[7],[3,'marketConfig']])
Z([[7],[3,'marketIndex']])
Z([3,'30b72eb8-1'])
Z(z[1])
Z(z[3])
Z([3,'swiper-container data-v-43f3857b'])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeMarketItem']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'swiperHeight']],[1,'px']]],[1,';']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'restNoticeData']])
Z(z[2])
Z([3,'rest-com data-v-43f3857b'])
Z([[6],[[7],[3,'item']],[3,'restCalendarData']])
Z(z[6])
Z([[2,'+'],[1,'30b72eb8-2-'],[[7],[3,'index']]])
Z(z[2])
Z([3,'swiper-dots data-v-43f3857b'])
Z(z[8])
Z(z[7])
Z([3,'30b72eb8-3'])
Z(z[2])
Z(z[4])
Z([[6],[[6],[[7],[3,'restNoticeData']],[1,0]],[3,'restCalendarData']])
Z(z[6])
Z([3,'30b72eb8-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var o6G=_n('view')
_rz(z,o6G,'class',0,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,1,e,s,gg)){l7G.wxVkey=1
var t9G=_mz(z,'tab-bar',['bind:__l',2,'bind:switchTab',1,'class',2,'data-event-opts',3,'isLite',4,'marketConfig',5,'marketIndex',6,'vueId',7],[],e,s,gg)
_(l7G,t9G)
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,10,e,s,gg)){a8G.wxVkey=1
var e0G=_mz(z,'swiper',['bindchange',11,'class',1,'current',2,'data-event-opts',3,'style',4],[],e,s,gg)
var bAH=_v()
_(e0G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_mz(z,'rest-calendar',['bind:__l',19,'class',1,'dateList',2,'isLite',3,'vueId',4],[],oDH,xCH,gg)
_(fEH,hGH)
return fEH
}
bAH.wxXCkey=4
_2z(z,18,oBH,e,s,gg,bAH,'item','index','')
_(a8G,e0G)
var oHH=_mz(z,'swiper-dots',['bind:__l',24,'class',1,'dotIndex',2,'list',3,'vueId',4],[],e,s,gg)
_(a8G,oHH)
}
else{a8G.wxVkey=2
var cIH=_mz(z,'rest-calendar',['bind:__l',29,'class',1,'dateList',2,'isLite',3,'vueId',4],[],e,s,gg)
_(a8G,cIH)
}
l7G.wxXCkey=1
l7G.wxXCkey=3
a8G.wxXCkey=1
a8G.wxXCkey=3
a8G.wxXCkey=3
_(r,o6G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.wxml'] = [$gwx1_XC_34, './pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.wxml'] = $gwx1_XC_34( './pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/marketSwiper/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.js";define("pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp"],{"469c":function(e,t,n){var a=n("892e");n.n(a).a},"892e":function(e,t,n){},a517:function(e,t,n){n.r(t);var a={hs:"A股",hk:"港股",us:"美股"},o={name:"rest-notice-swiper",props:{restNoticeData:{type:Array,default:function(){return[]}},content:{type:String,default:""},isLite:{type:Boolean,default:!0}},components:{RestCalendar:function(){n.e("/pages/asyncCom/stock-base-marquee/components/restCalendar").then(function(){return resolve(n("5c3a"))}.bind(null,n)).catch(n.oe)},TabBar:function(){n.e("/pages/asyncCom/stock-base-marquee/components/tabbar/mp").then(function(){return resolve(n("5da7"))}.bind(null,n)).catch(n.oe)},SwiperDots:function(){n.e("/pages/asyncCom/stock-base-marquee/components/swiperDots").then(function(){return resolve(n("b4a7"))}.bind(null,n)).catch(n.oe)}},data:function(){return{swiperHeight:150,marketIndex:0}},computed:{curActiveIndex:function(){return this.restNoticeData.findIndex((function(e){return e.b_current}))||0},marketConfig:function(){return this.restNoticeData.map((function(e){return{name:a[e.notice_market]}}))}},mounted:function(){this.restNoticeData.length>1&&(this.changeSwiperHeight(0),this.marketIndex=this.curActiveIndex)},methods:{changeSwiperHeight:function(e){var t=this;this.createSelectorQuery().select(".rest-com-wrapper-".concat(e)).boundingClientRect().exec((function(e){var n;t.swiperHeight=(null==e||null===(n=e[0])||void 0===n?void 0:n.height)+16||150}))},changeMarketItem:function(e){var t,n=(null==e||null===(t=e.detail)||void 0===t?void 0:t.current)||0;this.marketIndex=n,this.changeSwiperHeight(n)},marketSwitchTab:function(e){this.marketIndex=e||0}}},c=(n("469c"),n("2877")),r=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"43f3857b",null);t.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp-create-component",{"/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp-create-component":function(e,t,n){n("543d").createComponent(n("a517"))}},[["/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.js'});require("pages/asyncCom/stock-base-marquee/components/marketSwiper/mp.js");$gwx1_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_35 || [];
function gz$gwx1_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'value']])
Z([3,'__e'])
Z(z[1])
Z([3,'bulletin_bot_dialog_bg _div data-v-69eb67b2'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'closePicDialog']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'bot_dialog_con _div data-v-69eb67b2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_35=true;
var x=['./pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_35_1()
var lKH=_v()
_(r,lKH)
if(_oz(z,0,e,s,gg)){lKH.wxVkey=1
var aLH=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var tMH=_mz(z,'view',['catchtap',5,'class',1,'data-event-opts',2],[],e,s,gg)
var eNH=_n('rich-text')
_rz(z,eNH,'nodes',8,e,s,gg)
_(tMH,eNH)
_(aLH,tMH)
_(lKH,aLH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_35";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.wxml'] = [$gwx1_XC_35, './pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.wxml'] = $gwx1_XC_35( './pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/otherNoticeDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.js";define("pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog"],{"0963":function(e,o,t){t.r(o);var n={name:"otherNoticeDialog",props:{title:{type:String,default:""},content:{type:String,default:""},value:{type:Boolean,default:!1}},computed:{formatContent:function(){return this.content.replace("\n","<br>")}},methods:{closePicDialog:function(){var e;this.$emit("input",!1),null===(e=this.$el)||void 0===e||e.remove()}}},a=(t("f9ec"),t("2877")),c=Object(a.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(e){return e.stopPropagation(),void e.preventDefault()},e.e1=function(e){e.stopPropagation()})}),[],!1,null,"69eb67b2",null);o.default=c.exports},"866a":function(e,o,t){},f9ec:function(e,o,t){var n=t("866a");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog-create-component",{"/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog-create-component":function(e,o,t){t("543d").createComponent(t("0963"))}},[["/pages/asyncCom/stock-base-marquee/components/otherNoticeDialog-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.js'});require("pages/asyncCom/stock-base-marquee/components/otherNoticeDialog.js");$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'weekDateList'])
Z([[7],[3,'dateList']])
Z([3,'__i0__'])
Z([3,'dateItem'])
Z([[7],[3,'weekDateList']])
Z([3,'calendar-item _div data-v-2783fa5a'])
Z([3,'date-number _div data-v-2783fa5a'])
Z([[6],[[7],[3,'dateItem']],[3,'isHalf']])
Z([[6],[[7],[3,'dateItem']],[3,'isRest']])
Z([[2,'==='],[[6],[[7],[3,'dateItem']],[3,'tipsType']],[[6],[[7],[3,'restDayShowType']],[3,'open']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'dateItem']],[3,'tipsType']],[[6],[[7],[3,'restDayShowType']],[3,'holiday']]],[[6],[[7],[3,'dateItem']],[3,'holidayName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./pages/asyncCom/stock-base-marquee/components/restCalendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
var oPH=_v()
_(r,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_v()
_(cTH,oVH)
var cWH=function(lYH,oXH,aZH,gg){
var e2H=_n('view')
_rz(z,e2H,'class',6,lYH,oXH,gg)
var o4H=_n('view')
_rz(z,o4H,'class',7,lYH,oXH,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,8,lYH,oXH,gg)){x5H.wxVkey=1
}
else{x5H.wxVkey=2
var o6H=_v()
_(x5H,o6H)
if(_oz(z,9,lYH,oXH,gg)){o6H.wxVkey=1
}
else{o6H.wxVkey=2
var f7H=_v()
_(o6H,f7H)
if(_oz(z,10,lYH,oXH,gg)){f7H.wxVkey=1
}
f7H.wxXCkey=1
}
o6H.wxXCkey=1
}
x5H.wxXCkey=1
_(e2H,o4H)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,11,lYH,oXH,gg)){b3H.wxVkey=1
}
b3H.wxXCkey=1
_(aZH,e2H)
return aZH
}
oVH.wxXCkey=2
_2z(z,5,cWH,fSH,oRH,gg,oVH,'dateItem','__i0__','')
return cTH
}
oPH.wxXCkey=2
_2z(z,2,xQH,e,s,gg,oPH,'weekDateList','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/restCalendar.wxml'] = [$gwx1_XC_36, './pages/asyncCom/stock-base-marquee/components/restCalendar.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/restCalendar.wxml'] = $gwx1_XC_36( './pages/asyncCom/stock-base-marquee/components/restCalendar.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/restCalendar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/restCalendar.js";define("pages/asyncCom/stock-base-marquee/components/restCalendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/restCalendar"],{"5c3a":function(e,a,n){n.r(a);var t=n("199f"),o=["日","一","二","三","四","五","六"],s={name:"rest-notice-swiper",props:{dateList:{type:Array,default:function(){return[]}},isLite:{type:Boolean,default:!0}},data:function(){return{DateLabelList:o,restDayShowType:t.b}},methods:{}},c=(n("84c9"),n("2877")),r=Object(c.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"2783fa5a",null);a.default=r.exports},"84c9":function(e,a,n){var t=n("fea9");n.n(t).a},fea9:function(e,a,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/restCalendar-create-component",{"/pages/asyncCom/stock-base-marquee/components/restCalendar-create-component":function(e,a,n){n("543d").createComponent(n("5c3a"))}},[["/pages/asyncCom/stock-base-marquee/components/restCalendar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/restCalendar.js'});require("pages/asyncCom/stock-base-marquee/components/restCalendar.js");$gwx1_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_37 || [];
function gz$gwx1_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'value']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5205b3e8']],[1,'bulletin_bot_dialog_bg']],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'black'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'closePicDialog']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'bot_dialog_con _div data-v-5205b3e8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'contenttt _div data-v-5205b3e8'])
Z([3,'__l'])
Z([3,'data-v-5205b3e8'])
Z([[7],[3,'content']])
Z([[7],[3,'isLite']])
Z([[7],[3,'restDetailData']])
Z([3,'3754c606-1'])
Z(z[1])
Z([3,'rest-notice-adv-slot-wrapper _div data-v-5205b3e8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickDialogAdv']],[[4],[[5],[1,'$event']]]]]]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_37=true;
var x=['./pages/asyncCom/stock-base-marquee/components/restNoticeDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_37_1()
var h9H=_v()
_(r,h9H)
if(_oz(z,0,e,s,gg)){h9H.wxVkey=1
var o0H=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var cAI=_mz(z,'view',['catchtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var oBI=_n('view')
_rz(z,oBI,'class',7,e,s,gg)
var lCI=_mz(z,'market-swiper',['bind:__l',8,'class',1,'content',2,'isLite',3,'restNoticeData',4,'vueId',5],[],e,s,gg)
_(oBI,lCI)
var aDI=_mz(z,'view',['bindtap',14,'class',1,'data-event-opts',2],[],e,s,gg)
var tEI=_n('slot')
_(aDI,tEI)
_(oBI,aDI)
_(cAI,oBI)
_(o0H,cAI)
_(h9H,o0H)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_37";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/restNoticeDialog.wxml'] = [$gwx1_XC_37, './pages/asyncCom/stock-base-marquee/components/restNoticeDialog.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/restNoticeDialog.wxml'] = $gwx1_XC_37( './pages/asyncCom/stock-base-marquee/components/restNoticeDialog.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/restNoticeDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/restNoticeDialog.js";define("pages/asyncCom/stock-base-marquee/components/restNoticeDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/restNoticeDialog"],{"7aed":function(e,t,o){},d7c0:function(e,t,o){o.r(t);var a=o("9051"),n={name:"detailDialog",props:{title:{type:String,default:""},content:{type:String,default:""},restDetailData:{type:Array,require:!0},isLite:{type:Boolean,default:!0},value:{type:Boolean,default:!1},skin:{type:String,default:"white"},stockBridge:{type:Object,default:function(){}}},components:{MarketSwiper:function(){o.e("/pages/asyncCom/stock-base-marquee/components/marketSwiper/mp").then(function(){return resolve(o("a517"))}.bind(null,o)).catch(o.oe)}},mounted:function(){var e,t;((null===(e=this.stockBridge)||void 0===e?void 0:e.ENV)===a.a.WZQ||a.a.WZQ_LITE)&&(null===(t=this.stockBridge)||void 0===t||t.busEmit(a.f.COMMON_MARQUEE_EVENT,{data:{type:"restNoticeDialogShow"}}))},methods:{closePicDialog:function(){this.$emit("input",!1);try{var e;null===(e=this.$el)||void 0===e||e.remove()}catch(e){}},clickDialogAdv:function(){this.closePicDialog()}}},c=(o("e3ea"),o("2877")),i=Object(c.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(e){e.stopPropagation()})}),[],!1,null,"5205b3e8",null);t.default=i.exports},e3ea:function(e,t,o){var a=o("7aed");o.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/restNoticeDialog-create-component",{"/pages/asyncCom/stock-base-marquee/components/restNoticeDialog-create-component":function(e,t,o){o("543d").createComponent(o("d7c0"))}},[["/pages/asyncCom/stock-base-marquee/components/restNoticeDialog-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/restNoticeDialog.js'});require("pages/asyncCom/stock-base-marquee/components/restNoticeDialog.js");$gwx1_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_38 || [];
function gz$gwx1_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_38=true;
var x=['./pages/asyncCom/stock-base-marquee/components/swiperDots.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_38";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/swiperDots.wxml'] = [$gwx1_XC_38, './pages/asyncCom/stock-base-marquee/components/swiperDots.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/swiperDots.wxml'] = $gwx1_XC_38( './pages/asyncCom/stock-base-marquee/components/swiperDots.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/swiperDots";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/swiperDots.js";define("pages/asyncCom/stock-base-marquee/components/swiperDots.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/swiperDots"],{"501f":function(e,o,n){},"7e6c":function(e,o,n){var s=n("501f");n.n(s).a},b4a7:function(e,o,n){n.r(o);var s={props:{list:{type:Array,require:!0},dotIndex:{type:Number,default:0}},data:function(){return{}}},t=(n("7e6c"),n("2877")),a=Object(t.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"f3cce2c8",null);o.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/swiperDots-create-component",{"/pages/asyncCom/stock-base-marquee/components/swiperDots-create-component":function(e,o,n){n("543d").createComponent(n("b4a7"))}},[["/pages/asyncCom/stock-base-marquee/components/swiperDots-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/swiperDots.js'});require("pages/asyncCom/stock-base-marquee/components/swiperDots.js");$gwx1_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_39 || [];
function gz$gwx1_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_39=true;
var x=['./pages/asyncCom/stock-base-marquee/components/tabbar/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_39";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/tabbar/mp.wxml'] = [$gwx1_XC_39, './pages/asyncCom/stock-base-marquee/components/tabbar/mp.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/tabbar/mp.wxml'] = $gwx1_XC_39( './pages/asyncCom/stock-base-marquee/components/tabbar/mp.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/tabbar/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/tabbar/mp.js";define("pages/asyncCom/stock-base-marquee/components/tabbar/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/tabbar/mp"],{"5da7":function(e,a,t){t.r(a);var n=t("85b1"),o={props:{marketConfig:{type:Array,default:function(){return[]}},marketIndex:{type:Number,default:0},isLite:{type:Boolean,default:!0}},data:function(){return{}},methods:{switchTab:Object(n.a)((function(e){this.value!==e&&this.$emit("switchTab",e)}),200)}},c=(t("ec2b"),t("2877")),s=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"7d864caa",null);a.default=s.exports},e177:function(e,a,t){},ec2b:function(e,a,t){var n=t("e177");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/tabbar/mp-create-component",{"/pages/asyncCom/stock-base-marquee/components/tabbar/mp-create-component":function(e,a,t){t("543d").createComponent(t("5da7"))}},[["/pages/asyncCom/stock-base-marquee/components/tabbar/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/tabbar/mp.js'});require("pages/asyncCom/stock-base-marquee/components/tabbar/mp.js");$gwx1_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_40 || [];
function gz$gwx1_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([1,false])
Z([[4],[[5],[[5],[1,'data-v-b872da92']],[[2,'?:'],[[7],[3,'pickerStyle']],[1,'st-action-sheet_picker'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickOverlay']],[[4],[[5],[[4],[[5],[1,'maskClick']]]]]]]]])
Z([1,true])
Z([[7],[3,'maskClosable']])
Z([3,'bottom'])
Z([[7],[3,'value']])
Z([3,'27134824-1'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'zIndex']])
Z(z[1])
Z([3,'st-action-sheet-panel st-safe-area-pb _div data-v-b872da92'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'value']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'st-action-sheet-header']],[1,'border--bottom']],[1,'_div']],[1,'data-v-b872da92']],[[2,'?:'],[[7],[3,'subtitle']],[1,'st-action-sheet-header--subtitle'],[1,'']]]])
Z([[2,'!'],[[2,'||'],[[7],[3,'pickerStyle']],[[7],[3,'title']]]])
Z([[7],[3,'pickerStyle']])
Z([3,'st-action-sheet-title-group _div data-v-b872da92'])
Z([[7],[3,'title']])
Z([[7],[3,'subtitle']])
Z(z[21])
Z([3,'st-action-sheet-content _div data-v-b872da92'])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'data']])
Z(z[25])
Z(z[1])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'st-action-sheet-item']],[1,'border-bottom-1px']],[1,'_div']],[1,'data-v-b872da92']],[[2,'||'],[[6],[[7],[3,'item']],[3,'class']],[1,'']]],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'active']]],[1,'st-action-sheet-item_active'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'index']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'data']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[2,'!'],[[7],[3,'pickerStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_40=true;
var x=['./pages/asyncCom/stock-ui/mp/action-sheet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_40_1()
var xII=_mz(z,'popup',['bind:__l',0,'bind:clickOverlay',1,'center',1,'class',2,'data-event-opts',3,'mask',4,'maskClosable',5,'position',6,'show',7,'vueId',8,'vueSlots',9,'zIndex',10],[],e,s,gg)
var oJI=_mz(z,'view',['catchtap',12,'class',1,'data-event-opts',2,'hidden',3],[],e,s,gg)
var cLI=_mz(z,'view',['class',16,'hidden',1],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,18,e,s,gg)){hMI.wxVkey=1
}
var oNI=_n('view')
_rz(z,oNI,'class',19,e,s,gg)
var oPI=_n('rich-text')
_rz(z,oPI,'nodes',20,e,s,gg)
_(oNI,oPI)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,21,e,s,gg)){cOI.wxVkey=1
var lQI=_n('rich-text')
_rz(z,lQI,'nodes',22,e,s,gg)
_(cOI,lQI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
_(cLI,oNI)
hMI.wxXCkey=1
_(oJI,cLI)
var aRI=_n('view')
_rz(z,aRI,'class',23,e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,24,e,s,gg)){tSI.wxVkey=1
var eTI=_n('slot')
_(tSI,eTI)
}
else{tSI.wxVkey=2
var bUI=_v()
_(tSI,bUI)
var oVI=function(oXI,xWI,fYI,gg){
var h1I=_mz(z,'view',['bindtap',29,'class',1,'data-event-opts',2],[],oXI,xWI,gg)
var o2I=_n('rich-text')
_rz(z,o2I,'nodes',32,oXI,xWI,gg)
_(h1I,o2I)
_(fYI,h1I)
return fYI
}
bUI.wxXCkey=4
_2z(z,27,oVI,e,s,gg,bUI,'item','index','index')
}
tSI.wxXCkey=1
tSI.wxXCkey=3
_(oJI,aRI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,33,e,s,gg)){fKI.wxVkey=1
}
fKI.wxXCkey=1
_(xII,oJI)
_(r,xII)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_40";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/action-sheet/index.wxml'] = [$gwx1_XC_40, './pages/asyncCom/stock-ui/mp/action-sheet/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/action-sheet/index.wxml'] = $gwx1_XC_40( './pages/asyncCom/stock-ui/mp/action-sheet/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/action-sheet/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/action-sheet/index.js";define("pages/asyncCom/stock-ui/mp/action-sheet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/action-sheet/index"],{"9be2":function(e,t,n){n.r(t);var o={name:"ActionSheet",components:{Popup:function(){n.e("/pages/asyncCom/stock-ui/mp/mp-popup/index").then(function(){return resolve(n("ba2d"))}.bind(null,n)).catch(n.oe)}},props:{value:{type:Boolean,default:!1},data:{type:Array,default:function(){return[]}},active:{type:Number,default:-1},title:{type:String,default:""},subtitle:{type:String,default:""},maskClosable:{type:Boolean,default:!0},closeButton:{type:Boolean,default:!1},cancelTxt:{type:String,default:"取消"},pickerStyle:{type:Boolean,default:!1},confirmTxt:{type:String,default:"完成"},beforeClose:Function,zIndex:String},methods:{show:function(){this.$emit("input",!0)},hide:function(){this.$emit("input",!1)},maskClick:function(){this.maskClosable&&this.hide()},cancel:function(){this.hide(),this.$emit("cancel")},itemClick:function(e,t){this.hide(),this.$emit("select",e,t)},confirm:function(){var e=this;this.beforeClose?this.beforeClose((function(t){!1!==t&&(e.hide(),e.$emit("confirm"))})):(this.hide(),this.$emit("confirm"))}}},i=(n("bb66"),n("2877")),c=Object(i.a)(o,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(e){e.stopPropagation()})}),[],!1,null,"b872da92",null);t.default=c.exports},"9cbe":function(e,t,n){},bb66:function(e,t,n){var o=n("9cbe");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/action-sheet/index-create-component",{"/pages/asyncCom/stock-ui/mp/action-sheet/index-create-component":function(e,t,n){n("543d").createComponent(n("9be2"))}},[["/pages/asyncCom/stock-ui/mp/action-sheet/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/action-sheet/index.js'});require("pages/asyncCom/stock-ui/mp/action-sheet/index.js");$gwx1_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_41 || [];
function gz$gwx1_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'fake-input-container']],[1,'_div']],[[2,'+'],[1,'fake-input-container-'],[[7],[3,'textAlign']]]],[[2,'?:'],[[7],[3,'simpleMode']],[1,'fake-input-container--simple'],[1,'']]],[[2,'+'],[1,'fake-input-container-'],[[7],[3,'theme']]]]])
Z([[2,'==='],[[7],[3,'innerValue']],[1,'']])
Z([3,'__e'])
Z(z[2])
Z(z[2])
Z([[4],[[5],[[5],[[5],[[5],[1,'fake-input']],[1,'_div']],[1,'vue-ref']],[[7],[3,'inputCls']]]])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'focus']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'ontouchend']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'inputRef'])
Z([[7],[3,'showGlass']])
Z([3,'magnifying-glass _span'])
Z([[2,'!'],[[7],[3,'innerValue']]])
Z([3,'index'])
Z([3,'i'])
Z([[7],[3,'innerValue']])
Z(z[11])
Z([[2,'==='],[[7],[3,'cursorPosition']],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'cursorPosition']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'js-value _span'])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[11])
Z(z[15])
Z(z[16])
Z([3,'__l'])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[7],[3,'confirmType']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'onInput']]]]]]]],[[4],[[5],[[5],[1,'^delete']],[[4],[[5],[[4],[[5],[1,'onDelete']]]]]]]],[[4],[[5],[[5],[1,'^clear']],[[4],[[5],[[4],[[5],[1,'onClear']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'onClose']]]]]]]],[[4],[[5],[[5],[1,'^next']],[[4],[[5],[[4],[[5],[1,'onNext']]]]]]]],[[4],[[5],[[5],[1,'^buy']],[[4],[[5],[[4],[[5],[1,'onBuy']]]]]]]],[[4],[[5],[[5],[1,'^sell']],[[4],[[5],[[4],[[5],[1,'onSell']]]]]]]],[[4],[[5],[[5],[1,'^minus']],[[4],[[5],[[4],[[5],[1,'handleMinus']]]]]]]],[[4],[[5],[[5],[1,'^plus']],[[4],[[5],[[4],[[5],[1,'handlePlus']]]]]]]],[[4],[[5],[[5],[1,'^save']],[[4],[[5],[[4],[[5],[1,'handleSave']]]]]]]]])
Z([[2,'?:'],[[7],[3,'integer']],[[2,'?:'],[[7],[3,'extraKey']],[[7],[3,'extraKey']],[1,'']],[1,'.']])
Z([[7],[3,'showKeyboard']])
Z([[7],[3,'simpleMode']])
Z([[7],[3,'stepper']])
Z([[7],[3,'keyBoardTheme']])
Z([3,'0133f0c8-1'])
Z([[4],[[5],[1,'keyboard-top']]])
Z([3,'number-keyboard-top'])
Z([3,'keyboard-top'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_41=true;
var x=['./pages/asyncCom/stock-ui/mp/custom-input/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_41_1()
var o4I=_n('view')
_rz(z,o4I,'class',0,e,s,gg)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,1,e,s,gg)){l5I.wxVkey=1
}
var a6I=_mz(z,'view',['bindtap',2,'bindtouchend',1,'catchtouchmove',2,'class',3,'data-event-opts',4,'data-ref',5],[],e,s,gg)
var t7I=_v()
_(a6I,t7I)
if(_oz(z,8,e,s,gg)){t7I.wxVkey=1
var e8I=_n('label')
_rz(z,e8I,'class',9,e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,10,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
var xAJ=function(fCJ,oBJ,cDJ,gg){
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,15,fCJ,oBJ,gg)){oFJ.wxVkey=1
}
var cGJ=_v()
_(cDJ,cGJ)
if(_oz(z,16,fCJ,oBJ,gg)){cGJ.wxVkey=1
}
oFJ.wxXCkey=1
cGJ.wxXCkey=1
return cDJ
}
o0I.wxXCkey=2
_2z(z,13,xAJ,e,s,gg,o0I,'i','index','index')
b9I.wxXCkey=1
_(t7I,e8I)
}
var oHJ=_n('label')
_rz(z,oHJ,'class',17,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,18,e,s,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
var tKJ=function(bMJ,eLJ,oNJ,gg){
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,23,bMJ,eLJ,gg)){oPJ.wxVkey=1
}
var fQJ=_v()
_(oNJ,fQJ)
if(_oz(z,24,bMJ,eLJ,gg)){fQJ.wxVkey=1
}
oPJ.wxXCkey=1
fQJ.wxXCkey=1
return oNJ
}
aJJ.wxXCkey=2
_2z(z,21,tKJ,e,s,gg,aJJ,'i','index','index')
lIJ.wxXCkey=1
_(a6I,oHJ)
t7I.wxXCkey=1
_(o4I,a6I)
var cRJ=_mz(z,'number-keyboard',['bind:__l',25,'bind:buy',1,'bind:clear',2,'bind:close',3,'bind:delete',4,'bind:input',5,'bind:minus',6,'bind:next',7,'bind:plus',8,'bind:save',9,'bind:sell',10,'confirmType',11,'data-event-opts',12,'extraKey',13,'show',14,'simpleMode',15,'stepper',16,'theme',17,'vueId',18,'vueSlots',19],[],e,s,gg)
var hSJ=_mz(z,'slot',['name',45,'slot',1],[],e,s,gg)
_(cRJ,hSJ)
_(o4I,cRJ)
l5I.wxXCkey=1
_(r,o4I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_41";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/custom-input/index.wxml'] = [$gwx1_XC_41, './pages/asyncCom/stock-ui/mp/custom-input/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/custom-input/index.wxml'] = $gwx1_XC_41( './pages/asyncCom/stock-ui/mp/custom-input/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/custom-input/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/custom-input/index.js";define("pages/asyncCom/stock-ui/mp/custom-input/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/custom-input/index"],{"09e8":function(e,t,n){n.r(t);var i=n("ac04").a,o=(n("4652"),n("2877")),s=Object(o.a)(i,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.preventDefault(),t.stopPropagation(),e.__HOLDER__(t)},e.e1=function(t){return t.preventDefault(),t.stopPropagation(),e.ontouchmove(t)})}),[],!1,null,null,null);t.default=s.exports},4652:function(e,t,n){var i=n("f784");n.n(i).a},ac04:function(e,t,n){(function(e,i){e.__number_keyboard_instance=null,t.a={components:{NumberKeyboard:function(){n.e("/pages/asyncCom/stock-ui/mp/number-keyboard/index").then(function(){return resolve(n("95ee"))}.bind(null,n)).catch(n.oe)}},props:{value:[String,Number],placeholder:String,disabled:Boolean,readonly:Boolean,textAlign:{type:String,default:"left"},integer:Boolean,keyBoardTheme:{type:String,default:"default"},extraKey:String,showNext:Boolean,maxLength:{type:Number,default:Number.MAX_SAFE_INTEGER},confirmType:{type:String,default:"done"},simpleMode:Boolean,stepper:{type:Boolean,default:!1},theme:{type:String,default:"lite"},fontColor:{type:String,default:"#262e40"}},data:function(){return{innerValue:this.value,showKeyboard:!1,cursorPosition:0,isTouchMoving:!1}},computed:{inputCls:function(){return[this.showKeyboard?"focus":"",this.disabled?"fake-input-disabled":""]},showGlass:function(){return!e.__embedded__mode&&this.isTouchMoving}},watch:{value:function(e){this.innerValue=e}},methods:{focus:function(t){var n=this;e.__number_keyboard_instance&&e.__number_keyboard_instance!==this&&e.__number_keyboard_instance.onClose(),e.__number_keyboard_instance=this,!this.disabled&&!this.readonly&&(this.showKeyboard=!0,this.$emit("focus"),this.$nextTick((function(){n.getCursorPosition()})))},onInput:function(e){if("."===e&&(!this.innerValue||this.innerValue.indexOf(".")>-1))return!1;var t=this.innerValue.slice(0,this.cursorPosition)+e+this.innerValue.slice(this.cursorPosition);t.length>this.maxLength||(this.innerValue=t,this.cursorPosition=this.cursorPosition+String(e).length,"."!==e&&this.cursorPosition>this.innerValue.length&&(this.cursorPosition=this.innerValue.length-1),this.$emit("input",{detail:{value:this.innerValue}}))},onDelete:function(){this.cursorPosition<=0||(this.innerValue=this.innerValue.slice(0,this.cursorPosition-1)+this.innerValue.slice(this.cursorPosition),this.cursorPosition=this.cursorPosition-1,this.$emit("input",{detail:{value:this.innerValue}}))},onClear:function(){this.innerValue="",this.cursorPosition=0,this.$emit("input",{detail:{value:this.innerValue}})},onClose:function(){this.$emit("blur",{detail:{value:this.innerValue}}),this.showKeyboard=!1},blur:function(){this.onClose()},onNext:function(){this.$emit("next")},onBuy:function(){this.$emit("buy")},onSell:function(){this.$emit("sell")},ontouchmove:function(e){this.showKeyboard&&(this.isTouchMoving=!0,e.target.x=e.touches[0].clientX,this.getCursorPosition(e))},ontouchend:function(e){this.isTouchMoving=!1},getCursorPosition:function(e){var t=this;e?i.createSelectorQuery().in(this).select(".js-value").boundingClientRect((function(n){if(e.target.x-n.left<=0)t.cursorPosition=0;else if(e.target.x-n.left>=n.width)t.cursorPosition=t.innerValue.length;else{var i=n.width/t.innerValue.length;t.cursorPosition=Math.floor((e.target.x-n.left)/i)}})).exec():this.cursorPosition=this.innerValue.length},handleMinus:function(){this.$emit("minus")},handlePlus:function(){this.$emit("plus")},handleSave:function(){this.$emit("save")}}}}).call(this,n("c8ba"),n("543d").default)},f784:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/custom-input/index-create-component",{"/pages/asyncCom/stock-ui/mp/custom-input/index-create-component":function(e,t,n){n("543d").createComponent(n("09e8"))}},[["/pages/asyncCom/stock-ui/mp/custom-input/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/custom-input/index.js'});require("pages/asyncCom/stock-ui/mp/custom-input/index.js");$gwx1_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_42 || [];
function gz$gwx1_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-ecbdf028'])
Z([[7],[3,'mask']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-ecbdf028'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'onClickOverlay']]]]]]]]])
Z([[7],[3,'show']])
Z([3,'4cf8cc34-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_42=true;
var x=['./pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_42_1()
var cUJ=_n('view')
_rz(z,cUJ,'class',0,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,1,e,s,gg)){oVJ.wxVkey=1
var lWJ=_mz(z,'overlay',['bind:__l',2,'bind:click',1,'class',2,'data-event-opts',3,'show',4,'vueId',5],[],e,s,gg)
_(oVJ,lWJ)
}
var aXJ=_n('slot')
_(cUJ,aXJ)
oVJ.wxXCkey=1
oVJ.wxXCkey=3
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_42";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'] = [$gwx1_XC_42, './pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'] = $gwx1_XC_42( './pages/asyncCom/stock-ui/mp/mp-popup/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/mp-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/mp-popup/index.js";define("pages/asyncCom/stock-ui/mp/mp-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/mp-popup/index"],{6186:function(e,o,n){},"6e6b":function(e,o,n){var t=n("6186");n.n(t).a},ba2d:function(e,o,n){n.r(o);var t={name:"MpPopup",components:{Overlay:function(){n.e("/pages/asyncCom/stock-ui/mp/overlay/index").then(function(){return resolve(n("2ffc"))}.bind(null,n)).catch(n.oe)}},props:{show:Boolean,mask:{type:Boolean,default:!0},customClass:{type:String,default:""},position:{type:String,default:"center"},transition:{type:String,default:""},maskClosable:{type:Boolean,default:!1}},methods:{onClickOverlay:function(){this.maskClosable&&this.$emit("clickOverlay")}}},p=(n("6e6b"),n("2877")),a=Object(p.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"ecbdf028",null);o.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component",{"/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component":function(e,o,n){n("543d").createComponent(n("ba2d"))}},[["/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/mp-popup/index.js'});require("pages/asyncCom/stock-ui/mp/mp-popup/index.js");$gwx1_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_43 || [];
function gz$gwx1_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[1,'_div']],[[2,'?:'],[[2,'=='],[[7],[3,'theme']],[1,'custom']],[1,'st-number-keyboard__custom'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'||'],[[2,'||'],[[7],[3,'title']],[[7],[3,'closeButton']]],[[7],[3,'closeDone']]])
Z([3,'st-number-keyboard__title _div'])
Z([[7],[3,'closeButton']])
Z([[7],[3,'closeDone']])
Z([3,'keyboard-top'])
Z([3,'st-number-keyboard__body _div'])
Z([3,'st-number-keyboard__keys _div'])
Z([[2,'!=='],[[7],[3,'theme']],[1,'custom']])
Z([3,'__i1__'])
Z([3,'key'])
Z([[7],[3,'keys']])
Z([3,'text'])
Z([3,'__l'])
Z(z[0])
Z([3,'st-key__wrapper'])
Z([[6],[[7],[3,'key']],[3,'color']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^press']],[[4],[[5],[[4],[[5],[1,'handlePress']]]]]]]]])
Z([[6],[[7],[3,'key']],[3,'text']])
Z([[6],[[7],[3,'key']],[3,'type']])
Z([[2,'+'],[1,'ea003016-1-'],[[7],[3,'__i1__']]])
Z([[2,'=='],[[7],[3,'theme']],[1,'custom']])
Z([3,'st-number-keyboard__sidebar _div'])
Z(z[15])
Z(z[0])
Z(z[17])
Z(z[19])
Z([3,'delete'])
Z([3,'ea003016-2'])
Z(z[15])
Z(z[0])
Z(z[17])
Z(z[19])
Z([3,'清空'])
Z([3,'clear'])
Z([3,'ea003016-3'])
Z([[7],[3,'stepper']])
Z([3,'st-key__wrapper flex _div'])
Z(z[15])
Z(z[0])
Z([3,'flex-1'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^press']],[[4],[[5],[[4],[[5],[1,'handleMinus']]]]]]]]])
Z([1,true])
Z([3,'minus'])
Z([3,'ea003016-4'])
Z(z[15])
Z(z[0])
Z(z[42])
Z([[4],[[5],[[4],[[5],[[5],[1,'^press']],[[4],[[5],[[4],[[5],[1,'handlePlus']]]]]]]]])
Z(z[44])
Z([3,'plus'])
Z([3,'ea003016-5'])
Z(z[15])
Z(z[0])
Z(z[17])
Z([3,'blue'])
Z(z[19])
Z([[2,'?:'],[[7],[3,'stepper']],[1,false],[1,true]])
Z([[7],[3,'simpleMode']])
Z([[7],[3,'confirmTypeText']])
Z([[7],[3,'confirmType']])
Z([3,'ea003016-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_43=true;
var x=['./pages/asyncCom/stock-ui/mp/number-keyboard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_43_1()
var eZJ=_mz(z,'view',['bindtouchmove',0,'class',1,'data-event-opts',1],[],e,s,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,3,e,s,gg)){b1J.wxVkey=1
var o2J=_n('view')
_rz(z,o2J,'class',4,e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,5,e,s,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(o2J,o4J)
if(_oz(z,6,e,s,gg)){o4J.wxVkey=1
}
x3J.wxXCkey=1
o4J.wxXCkey=1
_(b1J,o2J)
}
var f5J=_n('slot')
_rz(z,f5J,'name',7,e,s,gg)
_(eZJ,f5J)
var c6J=_n('view')
_rz(z,c6J,'class',8,e,s,gg)
var o8J=_n('view')
_rz(z,o8J,'class',9,e,s,gg)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,10,e,s,gg)){c9J.wxVkey=1
}
else{c9J.wxVkey=2
var o0J=_v()
_(c9J,o0J)
var lAK=function(tCK,aBK,eDK,gg){
var oFK=_mz(z,'key',['bind:__l',15,'bind:press',1,'class',2,'color',3,'data-event-opts',4,'text',5,'type',6,'vueId',7],[],tCK,aBK,gg)
_(eDK,oFK)
return eDK
}
o0J.wxXCkey=4
_2z(z,13,lAK,e,s,gg,o0J,'key','__i1__','text')
}
c9J.wxXCkey=1
c9J.wxXCkey=3
_(c6J,o8J)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,23,e,s,gg)){h7J.wxVkey=1
var xGK=_n('view')
_rz(z,xGK,'class',24,e,s,gg)
var fIK=_mz(z,'key',['bind:__l',25,'bind:press',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(xGK,fIK)
var cJK=_mz(z,'key',['bind:__l',31,'bind:press',1,'class',2,'data-event-opts',3,'text',4,'type',5,'vueId',6],[],e,s,gg)
_(xGK,cJK)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,38,e,s,gg)){oHK.wxVkey=1
var hKK=_n('view')
_rz(z,hKK,'class',39,e,s,gg)
var oLK=_mz(z,'key',['bind:__l',40,'bind:press',1,'class',2,'data-event-opts',3,'small',4,'type',5,'vueId',6],[],e,s,gg)
_(hKK,oLK)
var cMK=_mz(z,'key',['bind:__l',47,'bind:press',1,'class',2,'data-event-opts',3,'small',4,'type',5,'vueId',6],[],e,s,gg)
_(hKK,cMK)
_(oHK,hKK)
}
var oNK=_mz(z,'key',['bind:__l',54,'bind:press',1,'class',2,'color',3,'data-event-opts',4,'large',5,'simpleMode',6,'text',7,'type',8,'vueId',9],[],e,s,gg)
_(xGK,oNK)
oHK.wxXCkey=1
oHK.wxXCkey=3
_(h7J,xGK)
}
h7J.wxXCkey=1
h7J.wxXCkey=3
_(eZJ,c6J)
b1J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_43";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/index.wxml'] = [$gwx1_XC_43, './pages/asyncCom/stock-ui/mp/number-keyboard/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/index.wxml'] = $gwx1_XC_43( './pages/asyncCom/stock-ui/mp/number-keyboard/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/number-keyboard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/number-keyboard/index.js";define("pages/asyncCom/stock-ui/mp/number-keyboard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/number-keyboard/index"],{"95ee":function(e,t,n){n.r(t);var s={name:"st-number-keyboard",components:{Key:function(){n.e("/pages/asyncCom/stock-ui/mp/number-keyboard/key").then(function(){return resolve(n("09a9"))}.bind(null,n)).catch(n.oe)}},props:{show:Boolean,title:{type:String,default:""},closeButton:Boolean,closeDone:Boolean,extraKey:{type:String,default:""},transition:{type:Boolean,default:!0},hideOnClickOutside:{type:Boolean,default:!0},theme:{type:String,default:"default"},embedded:{type:Boolean,default:!1},confirmType:{type:String,default:"done"},stepper:{type:Boolean,default:!1},simpleMode:Boolean},data:function(){return{ispc:!1}},computed:{keys:function(){for(var e=[],t=1;t<=9;t++)e.push({text:t});return"custom"===this.theme?e.push({text:"collapse",type:"collapse"},{text:0},{text:this.extraKey}):e.push({text:this.extraKey,type:["gray"]},{text:0},{text:"delete",type:["gray","delete"]}),e},confirmTypeText:function(){return"done"===this.confirmType?"确定":"next"===this.confirmType?"下一项":"buy"===this.confirmType?"买入":"sell"===this.confirmType?"卖出":"save"===this.confirmType?"保存":""}},mounted:function(){},beforeDestroy:function(){},methods:{handlePressKey:function(e){""!==e&&("delete"===e?this.$emit("delete"):this.$emit("input",e))},handlePress:function(e,t){if("delete"===t)this.$emit("delete");else if("clear"===t)this.$emit("clear");else if("close"===t||"collapse"===t||"done"===t)this.handleClose();else if("next"===t)this.$emit("next");else if("buy"===t)this.handleClose(),this.$emit("buy");else if("sell"===t)this.handleClose(),this.$emit("sell");else if("save"===t)this.handleClose(),this.$emit("save");else{if(""===e)return;this.$emit("input",e)}},handleClose:function(){this.$emit("close")},ontouchstart:function(e,t){var n=e.touches[0];this.startX=n.clientX,this.startY=n.clientY,this.sTime=+new Date},ontouchend:function(e,t){var n=e.changedTouches[0];this.endX=n.clientX,this.endY=n.clientY,this.handlePressKey(t)},listener:function(e){var t=e.key;this.show&&(t>=0&&t<=9||"."===t?this.handlePressKey(t):"Backspace"===t&&this.handlePressKey("delete"))},handleMinus:function(){this.$emit("minus")},handlePlus:function(){this.$emit("plus")}}},o=(n("e9f2"),n("2877")),a=Object(o.a)(s,(function(){var e=this,t=(e.$createElement,e._self._c,"custom"!==e.theme?e.__map(e.keys,(function(t,n){return{$orig:e.__get_orig(t),g0:!e.ispc&&t.type?t.type.includes("delete"):null,g1:!e.ispc&&t.type?t.type.includes("gray"):null,g2:e.ispc&&t.type?t.type.includes("delete"):null,g3:e.ispc&&t.type?t.type.includes("gray"):null}})):null);e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.__HOLDER__(t)},e.e1=function(t,n){var s;return n=((s=arguments[arguments.length-1].currentTarget.dataset).eventParams||s["event-params"]).key,t.stopPropagation(),e.ontouchstart(t,n.text)},e.e2=function(t,n){var s;return n=((s=arguments[arguments.length-1].currentTarget.dataset).eventParams||s["event-params"]).key,t.stopPropagation(),t.preventDefault(),e.ontouchend(t,n.text)},e.e3=function(t,n){var s;return n=((s=arguments[arguments.length-1].currentTarget.dataset).eventParams||s["event-params"]).key,t.stopPropagation(),e.handlePressKey(n.text)}),e.$mp.data=Object.assign({},{$root:{l0:t}})}),[],!1,null,null,null);t.default=a.exports},e9f2:function(e,t,n){var s=n("ea17");n.n(s).a},ea17:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/number-keyboard/index-create-component",{"/pages/asyncCom/stock-ui/mp/number-keyboard/index-create-component":function(e,t,n){n("543d").createComponent(n("95ee"))}},[["/pages/asyncCom/stock-ui/mp/number-keyboard/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/number-keyboard/index.js'});require("pages/asyncCom/stock-ui/mp/number-keyboard/index.js");$gwx1_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_44 || [];
function gz$gwx1_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'st-key']],[1,'_div']],[[7],[3,'getClass']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'==='],[[7],[3,'type']],[1,'delete']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_44=true;
var x=['./pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_44_1()
var aPK=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,3,e,s,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_44";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'] = [$gwx1_XC_44, './pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'] = $gwx1_XC_44( './pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/number-keyboard/key";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/number-keyboard/key.js";define("pages/asyncCom/stock-ui/mp/number-keyboard/key.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/number-keyboard/key"],{"09a9":function(e,t,o){o.r(t);var n={props:{type:{type:String,default:""},text:{type:[Number,String],default:""},color:{type:String,default:""},large:Boolean,loading:Boolean,simpleMode:Boolean},computed:{getClass:function(){return[this.color?"st-key--".concat(this.color):"",this.large?"st-key--large":"",this.active?"st-key--active":"","delete"===this.type||"clear"===this.type?"st-key--delete":"",this.simpleMode?"st-key--red":""]}},methods:{handlePressKey:function(e,t){this.$emit("press",e,t)}}},a=(o("2bc1"),o("2877")),s=Object(a.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.handlePressKey(e.text,e.type)})}),[],!1,null,null,null);t.default=s.exports},"2bc1":function(e,t,o){var n=o("8356");o.n(n).a},8356:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component",{"/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component":function(e,t,o){o("543d").createComponent(o("09a9"))}},[["/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/number-keyboard/key.js'});require("pages/asyncCom/stock-ui/mp/number-keyboard/key.js");$gwx1_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_45 || [];
function gz$gwx1_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'mp-overlay']],[1,'_div']],[1,'data-v-50f00447']],[[7],[3,'customClass']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClick']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'show']]])
Z([[2,'+'],[[2,'+'],[1,'z-index:'],[[7],[3,'zIndex']]],[1,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_45=true;
var x=['./pages/asyncCom/stock-ui/mp/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_45_1()
var bSK=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1,'data-event-opts',2,'hidden',3,'style',4],[],e,s,gg)
var oTK=_n('slot')
_(bSK,oTK)
_(r,bSK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_45";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/overlay/index.wxml'] = [$gwx1_XC_45, './pages/asyncCom/stock-ui/mp/overlay/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/overlay/index.wxml'] = $gwx1_XC_45( './pages/asyncCom/stock-ui/mp/overlay/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/overlay/index.js";define("pages/asyncCom/stock-ui/mp/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/overlay/index"],{"2a39":function(e,n,o){},"2ffc":function(e,n,o){o.r(n);var t={components:{},props:{show:Boolean,customStyle:String,customClass:{type:String,default:""},duration:{type:Number,default:300},zIndex:{type:Number,default:100}},watch:{show:{handler:function(e){},immediate:!0}},methods:{onClick:function(){this.$emit("click")},fn:function(){}}},a=(o("ec3f"),o("2877")),c=Object(a.a)(t,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(n){return n.stopPropagation(),e.fn(n)})}),[],!1,null,"50f00447",null);n.default=c.exports},ec3f:function(e,n,o){var t=o("2a39");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/overlay/index-create-component",{"/pages/asyncCom/stock-ui/mp/overlay/index-create-component":function(e,n,o){o("543d").createComponent(o("2ffc"))}},[["/pages/asyncCom/stock-ui/mp/overlay/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/overlay/index.js'});require("pages/asyncCom/stock-ui/mp/overlay/index.js");$gwx1_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_46 || [];
function gz$gwx1_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'yy-button']],[1,'_div']],[[2,'?:'],[[7],[3,'type']],[[2,'+'],[1,'yy-button-'],[[7],[3,'type']]],[1,'']]],[[2,'?:'],[[7],[3,'size']],[[2,'+'],[1,'yy-button-'],[[7],[3,'size']]],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'disabled']])
Z([[7],[3,'customStyle']])
Z([[6],[[7],[3,'$slots']],[3,'default']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_46=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_46_1()
var oVK=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1,'disabled',2,'style',3],[],e,s,gg)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,5,e,s,gg)){fWK.wxVkey=1
var cXK=_n('slot')
_(fWK,cXK)
}
else{fWK.wxVkey=2
}
fWK.wxXCkey=1
_(r,oVK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_46";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/button/index.wxml'] = [$gwx1_XC_46, './pages/asyncCom/stockfe-act-ui/h5/button/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/button/index.wxml'] = $gwx1_XC_46( './pages/asyncCom/stockfe-act-ui/h5/button/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/button/index.js";define("pages/asyncCom/stockfe-act-ui/h5/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/button/index"],{"69f4":function(t,e,n){n.r(e);var o={name:"st-button",props:{text:{type:String,default:"查看"},type:{type:String,default:"default"},size:String,disabled:{type:Boolean,default:!1},customStyle:{type:Object,default:function(){return{}}}},methods:{onClick:function(t){this.$emit("click",t)}}},c=n("2877"),a=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/button/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/button/index-create-component":function(t,e,n){n("543d").createComponent(n("69f4"))}},[["/pages/asyncCom/stockfe-act-ui/h5/button/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/button/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/button/index.js");$gwx1_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_47 || [];
function gz$gwx1_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'yy-count-down _div'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'text _div'])
Z([3,'top _div'])
Z([3,'slot-text'])
Z([3,'__l'])
Z([3,'scoped-ref'])
Z([[7],[3,'remaining']])
Z([3,'slot-sub-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_47=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_47_1()
var oZK=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var c1K=_n('view')
_rz(z,c1K,'class',3,e,s,gg)
var o2K=_n('view')
_rz(z,o2K,'class',4,e,s,gg)
var l3K=_n('slot')
_rz(z,l3K,'name',5,e,s,gg)
_(o2K,l3K)
var a4K=_mz(z,'scoped-slots-slot-text',['bind:__l',6,'class',1,'remaining',2],[],e,s,gg)
_(o2K,a4K)
_(c1K,o2K)
var t5K=_n('slot')
_rz(z,t5K,'name',9,e,s,gg)
_(c1K,t5K)
_(oZK,c1K)
_(r,oZK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_47";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/count-down/index.wxml'] = [$gwx1_XC_47, './pages/asyncCom/stockfe-act-ui/h5/count-down/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/count-down/index.wxml'] = $gwx1_XC_47( './pages/asyncCom/stockfe-act-ui/h5/count-down/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/count-down/index.js";define("pages/asyncCom/stockfe-act-ui/h5/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/count-down/index"],{"102b":function(e,t,n){n.r(t);var i={name:"yy-count-down",props:{logo:{type:String,required:!1,default:"https://wzq.gtimg.com/image/activity/icon-count.png"},duration:{type:Number,required:!0,default:8},paused:{type:Boolean,required:!1,default:!1}},data:function(){return{remaining:+this.duration,timer:null}},watch:{paused:function(e){e?this.pause():this.resume()}},mounted:function(){this.paused||this.resume()},methods:{pause:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},resume:function(){var e=this;this.timer=setInterval((function(){if(1===e.remaining)return e.$emit("timeend"),void clearInterval(e.timer);e.$emit("remain",e.remaining),e.remaining=e.remaining-1}),1e3)},handleClick:function(){this.$emit("clik")}},destroyed:function(){this.timer&&clearInterval(this.timer)}},a=n("2877"),o=Object(a.a)(i,(function(){var e=this;e.$createElement;e._self._c,"augmented"===e.$scope.data.scopedSlotsCompiler&&e.$setScopedSlotsParams("slot-text",{remaining:e.remaining})}),[],!1,null,null,null);t.default=o.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/count-down/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/count-down/index-create-component":function(e,t,n){n("543d").createComponent(n("102b"))}},[["/pages/asyncCom/stockfe-act-ui/h5/count-down/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/count-down/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/count-down/index.js");$gwx1_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_48 || [];
function gz$gwx1_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'guide _div'])
Z([3,'guide-icon'])
Z([[7],[3,'logo']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_48=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_48_1()
var b7K=_v()
_(r,b7K)
if(_oz(z,0,e,s,gg)){b7K.wxVkey=1
var o8K=_n('view')
_rz(z,o8K,'class',1,e,s,gg)
var x9K=_mz(z,'icon',['class',2,'logo',1],[],e,s,gg)
_(o8K,x9K)
var o0K=_n('slot')
_(o8K,o0K)
_(b7K,o8K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_48";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'] = [$gwx1_XC_48, './pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'] = $gwx1_XC_48( './pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/guide/index.js";define("pages/asyncCom/stockfe-act-ui/h5/guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/guide/index"],{"03dc":function(e,t,n){n.r(t);var i={name:"yy-guide",props:{logo:{type:String,default:"https://wzq.gtimg.com/resource/images/dce69f20cda5266b72ce09b5f580fde1.png"},duration:{type:Number,default:3}},data:function(){return{visible:!0,timer:null}},components:{Icon:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/icon/index").then(function(){return resolve(n("b502"))}.bind(null,n)).catch(n.oe)}},mounted:function(){var e=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){e.visible=!1,e.$emit("timeend")}),1e3*this.duration)},destroyed:function(){this.timer&&clearTimeout(this.timer)}},o=n("2877"),c=Object(o.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component":function(e,t,n){n("543d").createComponent(n("03dc"))}},[["/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/guide/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/guide/index.js");$gwx1_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_49 || [];
function gz$gwx1_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_49=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_49";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/icon/index.wxml'] = [$gwx1_XC_49, './pages/asyncCom/stockfe-act-ui/h5/icon/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/icon/index.wxml'] = $gwx1_XC_49( './pages/asyncCom/stockfe-act-ui/h5/icon/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/icon/index.js";define("pages/asyncCom/stockfe-act-ui/h5/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/icon/index"],{b502:function(e,t,n){n.r(t);var c={name:"yy-icon",props:{icon:String,type:String,size:{type:String,default:"default"}},computed:{logo:function(){if(this.icon)return this.icon;switch(this.type){case"close":return"https://wzq.gtimg.com/resource/images/801d9f219d0065d36bbd75fa79e1c052.png";default:return"https://wzq.gtimg.com/resource/images/66005d6da694ff953b1e2e6f084f5d4a.png"}}}},o=n("2877"),a=Object(o.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/icon/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/icon/index-create-component":function(e,t,n){n("543d").createComponent(n("b502"))}},[["/pages/asyncCom/stockfe-act-ui/h5/icon/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/icon/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/icon/index.js");$gwx1_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_50 || [];
function gz$gwx1_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'yy-snackbar _div'])
Z([3,'yy-snackbar-left _div'])
Z([[2,'-'],[[2,'-'],[[6],[[7],[3,'$slots']],[3,'yy']],[[7],[3,'snackbar']]],[[7],[3,'logo']]])
Z([3,'yy-snackbar-logo'])
Z([[7],[3,'logo']])
Z(z[4])
Z(z[5])
Z([3,'yy-snackbar-text'])
Z([[2,'!'],[[7],[3,'hideBtn']]])
Z([3,'__e'])
Z([3,'yy-snackbar-btn'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'btnText']])
Z([[2,'-'],[[2,'-'],[[2,'-'],[[6],[[7],[3,'$slots']],[3,'yy']],[[7],[3,'snackbar']]],[[7],[3,'btn']]],[[7],[3,'text']]])
Z([3,'yy-snackbar-btn-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_50=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/snackbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_50_1()
var hCL=_v()
_(r,hCL)
if(_oz(z,0,e,s,gg)){hCL.wxVkey=1
var oDL=_n('view')
_rz(z,oDL,'class',1,e,s,gg)
var oFL=_n('view')
_rz(z,oFL,'class',2,e,s,gg)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,3,e,s,gg)){lGL.wxVkey=1
var aHL=_n('slot')
_rz(z,aHL,'name',4,e,s,gg)
_(lGL,aHL)
}
else{lGL.wxVkey=2
var tIL=_v()
_(lGL,tIL)
if(_oz(z,5,e,s,gg)){tIL.wxVkey=1
var eJL=_mz(z,'icon',['class',6,'icon',1],[],e,s,gg)
_(tIL,eJL)
}
tIL.wxXCkey=1
tIL.wxXCkey=3
}
var bKL=_n('slot')
_rz(z,bKL,'name',8,e,s,gg)
_(oFL,bKL)
lGL.wxXCkey=1
lGL.wxXCkey=3
_(oDL,oFL)
var cEL=_v()
_(oDL,cEL)
if(_oz(z,9,e,s,gg)){cEL.wxVkey=1
var oLL=_mz(z,'button',['bindtap',10,'class',1,'data-event-opts',2,'text',3],[],e,s,gg)
var xML=_v()
_(oLL,xML)
if(_oz(z,14,e,s,gg)){xML.wxVkey=1
var oNL=_n('slot')
_rz(z,oNL,'name',15,e,s,gg)
_(xML,oNL)
}
else{xML.wxVkey=2
}
xML.wxXCkey=1
_(cEL,oLL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
_(hCL,oDL)
}
hCL.wxXCkey=1
hCL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_50";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/snackbar/index.wxml'] = [$gwx1_XC_50, './pages/asyncCom/stockfe-act-ui/h5/snackbar/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/snackbar/index.wxml'] = $gwx1_XC_50( './pages/asyncCom/stockfe-act-ui/h5/snackbar/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/snackbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/snackbar/index.js";define("pages/asyncCom/stockfe-act-ui/h5/snackbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/snackbar/index"],{"85b10":function(n,e,t){t.r(e);var o={name:"yy-snackbar",props:{logo:String,btnText:String,hideBtn:Boolean},data:function(){return{visible:!0}},components:{Icon:function(){t.e("/pages/asyncCom/stockfe-act-ui/h5/icon/index").then(function(){return resolve(t("b502"))}.bind(null,t)).catch(t.oe)},Button:function(){t.e("/pages/asyncCom/stockfe-act-ui/h5/button/index").then(function(){return resolve(t("69f4"))}.bind(null,t)).catch(t.oe)}},methods:{handleClick:function(){this.$emit("clik")},handleClose:function(){this.visible=!1,this.$emit("close")}}},c=t("2877"),a=Object(c.a)(o,(function(){var n=this;n.$createElement;n._self._c,n._isMounted||(n.e0=function(e){return e.stopPropagation(),n.handleClose(e)})}),[],!1,null,null,null);e.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/snackbar/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/snackbar/index-create-component":function(n,e,t){t("543d").createComponent(t("85b10"))}},[["/pages/asyncCom/stockfe-act-ui/h5/snackbar/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/snackbar/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/snackbar/index.js");$gwx1_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_51 || [];
function gz$gwx1_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'yy-bubble']],[1,'_div']],[1,'data-v-07ae8a77']],[1,'vue-ref']],[[4],[[5],[[5],[[2,'?:'],[[2,'!'],[[7],[3,'allowClose']]],[1,'noclose'],[1,'']]],[[2,'?:'],[[7],[3,'fixed']],[1,'fixed'],[1,'']]]]],[[2,'+'],[1,'bubble--'],[[7],[3,'bubbleid']]]]])
Z([3,'bubble'])
Z([[6],[[7],[3,'$root']],[3,'s0']])
Z([[7],[3,'logo']])
Z([3,'logo _div data-v-07ae8a77'])
Z([[2,'-'],[[2,'-'],[[6],[[7],[3,'$slots']],[3,'yy']],[[7],[3,'bubble']]],[[7],[3,'logo']]])
Z([3,'yy-bubble-logo'])
Z([3,'st-bubble-logo data-v-07ae8a77'])
Z(z[4])
Z([3,'yy-bubble-text'])
Z([[7],[3,'allowClose']])
Z([3,'__e'])
Z([3,'close-box _div data-v-07ae8a77'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleClose']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'close-img data-v-07ae8a77'])
Z([[7],[3,'closeImg']])
Z([3,'small'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_51=true;
var x=['./pages/asyncCom/stockfe-act-ui/mp/bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_51_1()
var cPL=_v()
_(r,cPL)
if(_oz(z,0,e,s,gg)){cPL.wxVkey=1
var hQL=_mz(z,'view',['class',1,'data-ref',1,'style',2],[],e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,4,e,s,gg)){oRL.wxVkey=1
var oTL=_n('view')
_rz(z,oTL,'class',5,e,s,gg)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,6,e,s,gg)){lUL.wxVkey=1
var aVL=_n('slot')
_rz(z,aVL,'name',7,e,s,gg)
_(lUL,aVL)
}
else{lUL.wxVkey=2
var tWL=_mz(z,'icon',['class',8,'icon',1],[],e,s,gg)
_(lUL,tWL)
}
lUL.wxXCkey=1
lUL.wxXCkey=3
_(oRL,oTL)
}
var eXL=_n('slot')
_rz(z,eXL,'name',10,e,s,gg)
_(hQL,eXL)
var cSL=_v()
_(hQL,cSL)
if(_oz(z,11,e,s,gg)){cSL.wxVkey=1
var bYL=_mz(z,'view',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var oZL=_mz(z,'icon',['class',15,'icon',1,'size',2,'type',3],[],e,s,gg)
_(bYL,oZL)
_(cSL,bYL)
}
oRL.wxXCkey=1
oRL.wxXCkey=3
cSL.wxXCkey=1
cSL.wxXCkey=3
_(cPL,hQL)
}
cPL.wxXCkey=1
cPL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_51";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/mp/bubble/index.wxml'] = [$gwx1_XC_51, './pages/asyncCom/stockfe-act-ui/mp/bubble/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/mp/bubble/index.wxml'] = $gwx1_XC_51( './pages/asyncCom/stockfe-act-ui/mp/bubble/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/mp/bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/mp/bubble/index.js";define("pages/asyncCom/stockfe-act-ui/mp/bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/mp/bubble/index"],{1143:function(t,e,n){var o=n("f89d");n.n(o).a},6739:function(t,e,n){(function(t){var o=n("a34a"),c=n.n(o);function r(t,e,n,o,c,r,i){try{var a=t[r](i),u=a.value}catch(t){return void n(t)}a.done?e(u):Promise.resolve(u).then(o,c)}function i(t){return function(){var e=this,n=arguments;return new Promise((function(o,c){var i=t.apply(e,n);function a(t){r(i,o,c,a,u,"next",t)}function u(t){r(i,o,c,a,u,"throw",t)}a(void 0)}))}}e.a={name:"yy-bubble",inject:{taskSelector:{default:""}},props:["config","wxSelect"],components:{Icon:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/icon/index").then(function(){return resolve(n("b502"))}.bind(null,n)).catch(n.oe)}},data:function(){return{visible:!0,bubbleStyle:{},arrowStyle:{}}},mounted:function(){var t,e=this;null!==(t=this.config)&&void 0!==t&&t.duration&&setTimeout((function(){e.handleClose()}),1e3*this.config.duration)},watch:{config:{handler:function(t){this.calBubblePosition(t)},immediate:!0}},computed:{logo:function(){return this.config.logo},closeImg:function(){return this.config.closeImg||""},fixed:function(){return this.config.fixed},bubbleid:function(){return this.config.bubbleid},allowClose:function(){return this.config.closable}},methods:{handleClose:function(){this.visible=!1},calBubblePosition:function(t){var e=this,n=t.width,o=(t.height,t.left),r=(t.top,t.hasBottomBar,t.direction),a=void 0===r?"fix-bottom-left":r,u=t.selector,s=750/this.getWindowWidth();this.arrowStyle={top:"".concat(-14/s,"px"),height:"".concat(-14/s,"px")},u&&setTimeout(i(c.a.mark((function t(){var r,i,l,f,b,p,d,h,g;return c.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=null,i=e.wxSelect?e.createSelectorQuery().select(u):null!==(r=e.taskSelector)&&void 0!==r&&r.value?wx.createSelectorQuery().in(null===(l=e.taskSelector)||void 0===l?void 0:l.value).select(u):wx.createSelectorQuery().in(e.$parent.$parent).select(u)){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,e.getNodeWidth(i);case 6:if(f=t.sent){t.next=9;break}return t.abrupt("return");case 9:f.width,b=f.height,p=f.top,d={},h={},g=20,t.t0=a,t.next="fix-bottom-left"===t.t0?16:"fix-bottom-right"===t.t0?19:22;break;case 16:return d={top:"".concat((p+b)*s,"rpx"),left:"".concat(10*s,"rpx")},h={top:"".concat(-14/s,"px"),left:"".concat((o+n/2-44-g/2)*s,"rpx")},t.abrupt("break",23);case 19:return d={top:"".concat((p+b)*s,"rpx"),right:"".concat(10*s,"rpx")},h={top:"".concat(-14/s,"px"),left:"".concat((o+n/2-44-g/2)*s,"rpx")},t.abrupt("break",23);case 22:return t.abrupt("break",23);case 23:e.bubbleStyle=d,e.arrowStyle=h;case 25:case"end":return t.stop()}}),t)}))),100)},getNodeWidth:function(t){return i(c.a.mark((function e(){var n;return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e,n){t.boundingClientRect((function(t){e(t)})).exec()}));case 2:return n=e.sent,e.abrupt("return",n);case 4:case"end":return e.stop()}}),e)})))()},getWindowWidth:function(){var e;return t.getSystemInfo({success:function(t){e=t.windowWidth}}),e}}}}).call(this,n("543d").default)},f89d:function(t,e,n){},fdbe:function(t,e,n){n.r(e);var o=n("6739").a,c=(n("1143"),n("2877")),r=Object(c.a)(o,(function(){var t=this,e=(t.$createElement,t._self._c,t.visible?t.__get_style([t.bubbleStyle]):null),n=t.visible?t.__get_style([t.arrowStyle]):null;t.$mp.data=Object.assign({},{$root:{s0:e,s1:n}})}),[],!1,null,"07ae8a77",null);e.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/mp/bubble/index-create-component",{"/pages/asyncCom/stockfe-act-ui/mp/bubble/index-create-component":function(t,e,n){n("543d").createComponent(n("fdbe"))}},[["/pages/asyncCom/stockfe-act-ui/mp/bubble/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/mp/bubble/index.js'});require("pages/asyncCom/stockfe-act-ui/mp/bubble/index.js");