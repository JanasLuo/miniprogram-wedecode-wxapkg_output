var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/moviepick/assist-list.json'] = {"navigationStyle":"custom","usingComponents":{}};
		__wxAppCode__['pages/moviepick/components/draw-activity/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/moviepick/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"draw-activity":"./components/draw-activity/_index","dialog":"../../components/dialog/_index"}};
		__wxAppCode__['pages/moviepick/prize-list.json'] = {"navigationStyle":"custom","usingComponents":{}};
		__wxAppCode__['pages/moviepick/rule.json'] = {"navigationStyle":"custom","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/moviepick/assist-list.wxml"]=["./footer.wxml","./pages/moviepick/components/_header.wxml",];__WXML_DEP__["./pages/moviepick/index.wxml"]=["./footer.wxml","./pages/moviepick/components/_error.wxml","./pages/moviepick/components/_header.wxml","./pages/moviepick/components/_objective.wxml","./pages/moviepick/components/_subjective.wxml",];__WXML_DEP__["./pages/moviepick/prize-list.wxml"]=["./footer.wxml","./pages/moviepick/components/_header.wxml",];__WXML_DEP__["./pages/moviepick/rule.wxml"]=["./footer.wxml","./pages/moviepick/components/_header.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
function gz$gwx6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_1
__WXML_GLOBAL__.ops_cached.$gwx6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_1
}
function gz$gwx6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_2)return __WXML_GLOBAL__.ops_cached.$gwx6_2
__WXML_GLOBAL__.ops_cached.$gwx6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_2);return __WXML_GLOBAL__.ops_cached.$gwx6_2
}
function gz$gwx6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_3)return __WXML_GLOBAL__.ops_cached.$gwx6_3
__WXML_GLOBAL__.ops_cached.$gwx6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'objective-state'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_3);return __WXML_GLOBAL__.ops_cached.$gwx6_3
}
function gz$gwx6_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_4)return __WXML_GLOBAL__.ops_cached.$gwx6_4
__WXML_GLOBAL__.ops_cached.$gwx6_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-progress'])
Z([3,'movie-list'])
Z([3,'movie-list-container'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[[6],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[3,'bonusDrawed']]]])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'bonusInfo']],[3,'step']],[1,1]],[[6],[[7],[3,'bonusInfo']],[3,'pickMovieId']]])
Z([3,'movie-picked-container'])
Z([[2,'&&'],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[[6],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[3,'bonusDrawed']]])
Z([[6],[[7],[3,'bonusInfo']],[3,'pickedMovieInfo']])
Z([[2,'==='],[[7],[3,'activityStatus']],[1,2]])
Z([[8],'movieList',[[7],[3,'movieList']]])
Z([3,'movie-swipper'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx6_4);return __WXML_GLOBAL__.ops_cached.$gwx6_4
}
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/moviepick/components/_error.wxml','./pages/moviepick/components/_header.wxml','./pages/moviepick/components/_objective.wxml','./pages/moviepick/components/_subjective.wxml'];d_[x[0]]={}
d_[x[0]]["error"]=function(e,s,r,gg){
var z=gz$gwx6_1()
var b=x[0]+':error'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_error.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["header"]=function(e,s,r,gg){
var z=gz$gwx6_2()
var b=x[1]+':header'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_header.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx6_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["objective-state"]=function(e,s,r,gg){
var z=gz$gwx6_3()
var b=x[2]+':objective-state'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_objective.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx6_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["main-progress"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':main-progress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["movie-list"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':movie-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',2,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(fE,cI)
var oJ=_oz(z,10,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],1,4802)
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["movie-swipper"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':movie-swipper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx6_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_error.wxml'] = [$gwx6, './pages/moviepick/components/_error.wxml'];else __wxAppCode__['pages/moviepick/components/_error.wxml'] = $gwx6( './pages/moviepick/components/_error.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_header.wxml'] = [$gwx6, './pages/moviepick/components/_header.wxml'];else __wxAppCode__['pages/moviepick/components/_header.wxml'] = $gwx6( './pages/moviepick/components/_header.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_objective.wxml'] = [$gwx6, './pages/moviepick/components/_objective.wxml'];else __wxAppCode__['pages/moviepick/components/_objective.wxml'] = $gwx6( './pages/moviepick/components/_objective.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_subjective.wxml'] = [$gwx6, './pages/moviepick/components/_subjective.wxml'];else __wxAppCode__['pages/moviepick/components/_subjective.wxml'] = $gwx6( './pages/moviepick/components/_subjective.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_pick-comp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),i=require("../../../scripts/utils");module.exports=t.extends({key:"PickComp",data:{},constructor:function(){t.apply(this,arguments)},bindEvent:function(){this.page.pick=i.throttle(this.pick.bind(this),2e3)},pick:function(t){var i=t.currentTarget.dataset,e=i.movieId,s=i.index;this.emit("pickMovie",e,s)},flaunt:function(){this.emit("flaunt"),this.emit("requestSubscribeTrigger")},getResult:function(){this.emit("getResult"),this.emit("requestSubscribeTrigger")},requestSubscribe:function(){this.emit("requestSubscribeTrigger")}})}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_pick-comp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_share-photo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={getDrawData:function(e,r,t,i,d){return{width:750,height:1299,imgArr:[{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/0a37e36ea26187d8c498fe7fc79fe676.png",x:0,y:0,width:750,height:1299,zIndex:1,id:1},{drawType:"image",url:d,x:251,y:695,width:246,height:322,zIndex:2,id:2,borderColor:"#F7D698",borderWidth:2,borderRadius:12}],rectArr:[],avatarArr:[{drawType:"avatar",x:376,y:487,zIndex:3,radius:54,url:t||"https://obj.pipi.cn/festatic/common/image/340a1b93e08ad891ec1dbba43a05bdfe.png",id:3,borderColor:"#FFAB10",borderWidth:2},{drawType:"avatar",x:602,y:1149,zIndex:6,radius:74,url:e,id:6}],circleArr:[],textArr:[{drawType:"text",x:375,y:570,zIndex:5,color:"#EA261E",text:r||"",fontSize:22,textAlign:"center",id:5},{drawType:"text",x:375,y:1058,zIndex:6,color:"#996C5A",text:i,fontSize:27,textAlign:"center",id:6,fontWeight:"bold"}],lineArr:[],shapeArr:[]}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_share-photo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_time-change.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e.toString().length<2?"0"+e:e}module.exports={getDateOrTime:function(t){var n=new Date(t.replace(/-/g,"/")),g=n.getTime(),r=(new Date).getTime()-g;if(!(r<0))return r/864e5>=1?n.getMonth()+1+"月"+n.getDate()+"日":e(n.getHours())+":"+e(n.getMinutes())},getDate:function(e){return(e=new Date(e.replace(/-/g,"/"))).getMonth()+1+"月"+e.getDate()+"日"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_time-change.js'});$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./pages/moviepick/assist-list.wxml','components/_header.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var cF=e_[x[0]].i
var hG=e_[x[0]].j
_ai(cF,x[1],e_,x[0],1,1)
var oH=_v()
_(r,oH)
var cI=_oz(z,0,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK={}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,52)
_ic(x[2],e_,x[0],e,s,r,gg);
cF.pop()
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/assist-list.wxml'] = [$gwx6_XC_0, './pages/moviepick/assist-list.wxml'];else __wxAppCode__['pages/moviepick/assist-list.wxml'] = $gwx6_XC_0( './pages/moviepick/assist-list.wxml' );
	;__wxRoute = "pages/moviepick/assist-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/assist-list.js";define("pages/moviepick/assist-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(t[a]=s[a])}return t},e=require("./components/_time-change"),s=getApp();s.MoviePage({val_cid:"c_movie_qkt0vs3t",data:{assistRecords:[]},onLoad:function(t){var e=this;this.options=t;var a=t.bonusId;s.checkLogin((function(){e.fetchData(a)}),(function(){wx.navigateBack()}))},fetchData:function(a){var n=this;s.request().get("/market/assist/bonus/records.json").header({token:s.$user.token}).query({bonusId:a,token:s.$user.token,channelId:s.channelId}).host("api").end().then((function(s){if(s.body&&s.body.success&&s.body.data){var a=s.body.data.assistRecords;a=(a=a||[]).map((function(s){return t({},s,{assistDate:(0,e.getDateOrTime)(s.assistTime)})})),n.setData({assistRecords:a||[]})}else n.toast(s.body.errMsg||"召唤记录获取失败")})).catch((function(t){n.toast("召唤记录获取失败"),n.reportError(t)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviepick/assist-list.js'});require("pages/moviepick/assist-list.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./pages/moviepick/components/draw-activity/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/draw-activity/_index.wxml'] = [$gwx6_XC_1, './pages/moviepick/components/draw-activity/_index.wxml'];else __wxAppCode__['pages/moviepick/components/draw-activity/_index.wxml'] = $gwx6_XC_1( './pages/moviepick/components/draw-activity/_index.wxml' );
	;__wxRoute = "pages/moviepick/components/draw-activity/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/components/draw-activity/_index.js";define("pages/moviepick/components/draw-activity/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({data:{color:[0,0,0,0,0,0,0],canDraw:!0,leftDrawCount:0,couponMap:{}},properties:{subAssistInfo:{type:Object,value:{leftDrawCount:0},observer:"subAssistInfo"},couponList:{type:Array,value:[],observer:"couponListUpdate"},activityStatus:{type:Number,value:2}},attached:function(){this.loadAnimation()},methods:{couponListUpdate:function(t){if(t&&t.length){var a={};t.forEach((function(t,o){a[t]=o})),this.setData({couponMap:a})}},subAssistInfo:function(t){t&&this.setData({leftDrawCount:t.leftDrawCount})},loadAnimation:function(t){var a=[0,0,0,0,0,0,0];void 0!==t?a[t]=1:a[0]=1,this.setData({color:a})},clickLuck:function(){try{this.stats("b_movie_rk0ypmgj_mc")}catch(t){}this.triggerEvent("showSubscribe");var t=this.properties,a=t.subAssistInfo,o=t.activityStatus,s=this.data,e=s.leftDrawCount,n=s.canDraw;!this.data.leftDrawCount||!n||a.leftDrawCount<=0||2!==o||(this.setData({canDraw:!1,color:[1,0,0,0,0,0,0],leftDrawCount:e-1}),this.triggerEvent("draw"))},setStop:function(t,a){var o=this;if(a)this.setData({canDraw:!0,leftDrawCount:this.data.leftDrawCount+1});else{var s=this.data.couponMap[t];setTimeout((function(){o.stop(s)}),0)}},stop:function(t){clearInterval(null);for(var a=-1,o=this.data.color,s=0;s<o.length;s++)1===o[s]&&(a=s);var e=a+1;this.stopLuck(t,e,100,10)},stopLuck:function(t,a,o,s){var e=this,n=this.data.color;setTimeout((function(){a>7?(a=0,n[7]=0):0!=a&&(n[a-1]=0),n[a]=1,e.setData({color:n}),o<400||a!=t?(s++,o+=s,a++,e.stopLuck(t,a,o,s)):setTimeout((function(){e.triggerEvent("showResult"),e.setData({canDraw:!0})}),1e3)}),o)},reset:function(){this.setData({canDraw:!0})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/moviepick/components/draw-activity/_index.js'});require("pages/moviepick/components/draw-activity/_index.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'pageStatus']]])
Z([3,'error'])
Z([[2,'&&'],[[7],[3,'pageStatus']],[[7],[3,'isObjective']]])
Z([[10],[[7],[3,'bonusInfo']]])
Z([3,'objective-state'])
Z([[7],[3,'pageStatus']])
Z([3,'requestSubscribeTrigger'])
Z([3,'subjective-container my-movie-pick'])
Z([a,[3,'margin-top: -'],[[7],[3,'clipHeight']],[3,'rpx']])
Z([[9],[[8],'bonusInfo',[[7],[3,'bonusInfo']]],[[8],'stepInfo',[[6],[[7],[3,'activityInfo']],[3,'stepInfo']]]])
Z([3,'main-progress'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'stepDesc',[[6],[[7],[3,'activityInfo']],[3,'stepDesc']]],[[8],'activityStatus',[[6],[[7],[3,'activityInfo']],[3,'activityStatus']]]],[[8],'movieList',[[7],[3,'movieList']]]],[[8],'bonusInfo',[[7],[3,'bonusInfo']]]],[[8],'pick',[[7],[3,'pick']]]],[[8],'drawAwardLeftTime',[[7],[3,'drawAwardLeftTime']]]],[[8],'remainTotalTime',[[7],[3,'remainTotalTime']]]])
Z([3,'movie-list'])
Z([[2,'&&'],[[7],[3,'activityInfo']],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']]])
Z([3,'toDraw'])
Z([3,'showDrawModal'])
Z(z[6])
Z([[2,'&&'],[[7],[3,'activityInfo']],[[6],[[7],[3,'activityInfo']],[3,'awardPool']]])
Z([3,'draw-activity'])
Z([[2,'?:'],[[7],[3,'bonusInfo']],[[6],[[7],[3,'bonusInfo']],[3,'subAssistInfo']],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']],[1,2]])
Z([[2,'&&'],[[7],[3,'showDrawModal']],[[7],[3,'drawResult']]])
Z([[7],[3,'showFinallyModal']])
Z([[7],[3,'showShareImg']])
Z([3,'dialog-auth'])
Z([3,'dialogAuth'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./pages/moviepick/index.wxml','components/_objective.wxml','components/_subjective.wxml','components/_header.wxml','components/_error.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var eN=e_[x[0]].i
var bO=e_[x[0]].j
_ai(eN,x[1],e_,x[0],1,1)
_ai(eN,x[2],e_,x[0],1,43)
_ai(eN,x[3],e_,x[0],1,86)
_ai(eN,x[4],e_,x[0],1,125)
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var oR=_v()
_(oP,oR)
var fS=_oz(z,1,e,s,gg)
var cT=_gd(x[0],fS,e_,d_)
if(cT){
var hU={}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[0],1,229)
}
else if(_oz(z,2,e,s,gg)){oP.wxVkey=2
var oV=_v()
_(oP,oV)
var cW=_oz(z,4,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],1,414)
}
else{oP.wxVkey=3
var aZ=_mz(z,'view',['bindtap',6,'class',1,'style',2],[],e,s,gg)
var o4=_v()
_(aZ,o4)
var x5=_oz(z,10,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,835)
var c8=_v()
_(aZ,c8)
var h9=_oz(z,12,e,s,gg)
var o0=_gd(x[0],h9,e_,d_)
if(o0){
var cAB=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[0],1,932)
var oBB=_mz(z,'draw-activity',['activityStatus',13,'bind:draw',1,'bind:showResult',2,'bind:showSubscribe',3,'couponList',4,'id',5,'subAssistInfo',6],[],e,s,gg)
_(aZ,oBB)
var t1=_v()
_(aZ,t1)
if(_oz(z,20,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,21,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(aZ,b3)
if(_oz(z,22,e,s,gg)){b3.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
_(oP,aZ)
}
var xQ=_v()
_(r,xQ)
if(_oz(z,23,e,s,gg)){xQ.wxVkey=1
}
var lCB=_mz(z,'dialog',['customClass',24,'id',1,'isShowCloseBtn',2],[],e,s,gg)
_(r,lCB)
_ic(x[5],e_,x[0],e,s,r,gg);
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
eN.pop()
eN.pop()
eN.pop()
eN.pop()
bO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/index.wxml'] = [$gwx6_XC_2, './pages/moviepick/index.wxml'];else __wxAppCode__['pages/moviepick/index.wxml'] = $gwx6_XC_2( './pages/moviepick/index.wxml' );
	;__wxRoute = "pages/moviepick/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/index.js";define("pages/moviepick/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function s(o,i){try{var r=e[o](i),n=r.value}catch(t){return void a(t)}if(!r.done)return Promise.resolve(n).then((function(t){s("next",t)}),(function(t){s("throw",t)}));t(n)}("next")}))}}var a=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var a=[],s=!0,o=!1,i=void 0;try{for(var r,n=t[Symbol.iterator]();!(s=(r=n.next()).done)&&(a.push(r.value),!e||a.length!==e);s=!0);}catch(t){o=!0,i=t}finally{try{!s&&n.return&&n.return()}finally{if(o)throw i}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},s=require("../../scripts/wxacode-unlimit"),o=require("./components/_share-photo"),i=t(require("../../scripts/cloud")),r=t(require("./components/_pick-comp.js")),n=require("./components/_time-change"),c=getApp(),u="ACaE_SUK92iR1zaatZADEp1_tXuQ8k7Gwc9s8LJsuHM",d="242c148949f479170d2ab23b705594a6",h={val_cid:"c_movie_ugmxines",data:{drawing:!1,isObjective:!1,movieList:[],shareImageUrl:"",drawAwardLeftTime:"",drawResult:null,showDrawModal:!1,showBack:!0,pageStatus:!0,clipHeight:0,activityCode:"",showSubscribeModal:!1,showFinallyModal:!1},onLoad:function(t){var e=this,a=wx.getSystemInfoSync();if(a&&a.screenWidth&&a.screenHeight&&a.safeArea&&a.safeArea.bottom){var s=a.screenWidth,o=a.screenHeight,i=a.safeArea.bottom,n=Math.max(i,o),u=Math.min(Math.floor(s/375*812-n),90);this.setData({clipHeight:u})}this.options=t;var d=t.bonusId,l=t.userId,m=t.pagesource,f=t.activityCode;m&&(h.val_val={pagesource:m},h.val_lab={pagesource:m}),!d||c.$user.userId&&String(c.$user.userId)===l||(h.val_cid="c_movie_dkw9twko"),d&&l!==String(c.$user.userId)?c.checkLogin((function(){c.$user.userId&&String(c.$user.userId)===l?(e.fetchData(),e.setData({isObjective:!1}),e.dialogAuth=e.dialogAuth||e.selectComponent("#dialogAuth")):(e.setData({bonusId:d}),e.fetchData(d),e.assistFriend(d,l),e.dialogAuth=e.dialogAuth||e.selectComponent("#dialogAuth"))}),(function(){e.fetchData(d),e.setData({isObjective:!0,showBack:!1,activityCode:f,bonusId:d}),e.dialogAuth=e.dialogAuth||e.selectComponent("#dialogAuth")})):(this.fetchData(),this.setData({isObjective:!1,activityCode:f}),this.dialogAuth=this.dialogAuth||this.selectComponent("#dialogAuth"),this.getSubscribe()),this.pickComp=new r.default({page:this}),this.pickComp.on("pickMovie",(function(t,a){e.pickMovie(t,a)})),this.pickComp.on("flaunt",(function(){e.flaunt()})),this.pickComp.on("getResult",(function(){e.getResult()})),this.pickComp.on("requestSubscribeTrigger",(function(){e.requestSubscribeTrigger()}))},onUnload:function(){this.remainPayTimer&&(clearInterval(this.remainPayTimer),this.remainPayTimer=null)},onPullDownRefresh:function(){var t=this.options,e=t.bonusId,a=t.userId;e&&a!==String(c.$user.userId)?this.fetchData(e):this.fetchData(),this.remainPayTimer&&(clearInterval(this.remainPayTimer),this.remainPayTimer=null)},riskWrapper:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){c.riskWrapper((function(e){var s=a(e,3),o=s[0],i=s[1],r=s[2];t({uuid:c.$uuidV2,cityId:c.$location&&c.$location.city&&c.$location.city.id?c.$location.city.id:0,clientType:"wechat_small_program",version:c.version||"wallet-v1.0.0",userAgent:"wxapp",appletsFingerprint:r,deviceInfoByQQ:JSON.stringify(i),appId:c.appId,openId:c.$user&&c.$user.openId,code:o&&o.code?o.code:""})}))})));case 1:case"end":return t.stop()}}),e,t)})))()},resolveRemainTime:function(t){var e=this;if(!t)return!1;var s=t.split(":"),o=a(s,3),i=60*(o[0]-0)*60+60*(o[1]-0)+(o[2]-0);this.setData({remainTotalTime:i},(function(){0!==i&&(e.remainPayTimer&&clearInterval(e.remainPayTimer),e.remainPayTimer=setInterval((function(){var t=e.data.remainTotalTime;if(0===t)return clearInterval(e.remainPayTimer),e.remainPayTimer=null,void e.fetchData();t--;var a=""+Math.floor(t/3600),s=""+Math.floor(t%3600/60),o=""+Math.floor(t%60),i=(1===a.length?"0"+a:a)+":"+(1===s.length?"0"+s:s)+":"+(1===o.length?"0"+o:o);e.setData({remainTotalTime:t,drawAwardLeftTime:i})}),1e3))}))},fetchData:function(t){var e=this,a=this.options.activityCode;this.loading(!0),t?c.request().get("/market/assist/bonus/share/info.json").header({token:c.$user.token}).query({bonusId:t,channelId:c.channelId}).host("api").end().then((function(t){if(t.body&&t.body.success&&t.body.data&&t.body.data.pickMovieId){var a=t.body.data;e.fetchMovieList(t.body.data.pickMovieId).then((function(t){t&&t.length&&(a.pickedMovieInfo=t[0],e.setData({bonusInfo:a})),e.loading(!1)})),e.setData({pageStatus:!0})}else e.toast(t.body.message||"数据获取失败"),e.loading(!1),e.setData({pageStatus:!1})})).catch((function(t){e.loading(!1),e.toast("数据获取失败"),e.reportError([t]),e.setData({pageStatus:!1})})):(c.request().get("/market/assist/bonus/info.json").header({token:c.$user.token}).query({activityCode:a,channelId:c.channelId}).host("api").end().then((function(t){if(t.body&&t.body.success&&t.body.data){var s=t.body.data,o=s.activityInfo,i=s.bonusInfo,r=e.data.movieList;if(i){if(i.mainAssistInfo){var u=i.mainAssistInfo,d=u.drawAwardLeftTime,h=u.drawAwardTime;d?e.resolveRemainTime(d):h&&e.setData({drawAwardLeftTime:(0,n.getDate)(h)})}i.pickMovieId&&e.fetchMovieList(i.pickMovieId).then((function(t){t&&t.length&&(i.pickedMovieInfo=t[0]),e.setData({bonusInfo:i}),e.loading(!1)}));try{i&&2===o.activityStatus&&(e.stats("view","b_movie_b307um7z_mv",{click_type:i.step>2?"share":"buy"}),1===i.step&&e.stats("view","b_movie_mgc6olb5_mv"))}catch(t){}}o&&o.movieIds&&(r.length&&i&&i.pickMovieId?e.setData({movieList:r.filter((function(t){return t.id!==i.pickMovieId}))}):e.fetchMovieList(o.movieIds.join(",")).then((function(t){r=i&&i.pickMovieId?t.filter((function(t){return t.id!==i.pickMovieId})):t,e.setData({movieList:r}),e.loading(!1)}))),e.setData({activityInfo:o,bonusInfo:i,pageStatus:!0}),i&&i.bonusId&&e.getSharePhoto(i.bonusId,c.$user.userId,a)}else e.toast(t.body.errMsg||"获取活动信息失败，请稍后重试"),e.setData({pageStatus:!1})})).catch((function(t){e.loading(!1),t&&e.reportError([{message:"国庆红包裂变活动-主态数据拉取-"+t.message,error:t}]),e.handleError(t),e.setData({pageStatus:!1})})),this.selectComponent("#draw-activity").reset())},getSubscribe:function(){var t=this;this.getAlwaysSubscribe("module").then((function(e){0===(e=e||{})[u]&&t.querySubscribeRelation({templateId:u,biz:t.SM_BIZ_ENUM.ORDER,scene:d}).then((function(e){e.success&&e.model&&0===e.model.count&&t.setData({showSubscribeModal:!0})}))}))},requestSubscribeTrigger:function(){var t=this.data,e=t.showSubscribeModal,a=t.bonusInfo;e&&(a&&a.step>0?this.requestSubscribe():this.setData({showSubscribeModal:!1}))},requestSubscribe:function(){var t=this;this.setData({showSubscribeModal:!1}),this.requestSubscribeMessage({tpls:[u],biz:this.SM_BIZ_ENUM.ORDER,scene:d,isShowGuide:!1,isShowReOpenGuide:!1}).then((function(e){e.success||t.reportError([{message:"国庆红包裂变活动-用户订阅失败: "+e.errMsg}])})).catch((function(e){t.reportError([{message:"国庆红包裂变活动-用户订阅失败",error:e}])}))},fetchMovieList:function(t){var e=this;return c.request().get("/mmdb/movie/list/info.json").query({channelId:c.channelId,movieIds:t,ci:c.$location.city?c.$location.city.id:1}).header({token:(c.$user||{}).token,"content-type":"application/json"}).host("api").end().then((function(t){var a=t.body.data;if(a.movies&&a.movies.length)return a.movies=a.movies.map((function(t){return t.img=t.img?t.img.replace("w.h/",""):"",t})),a.movies;e.toast("拉取电影列表失败"),e.reportError([{message:"国庆红包裂变活动-获取电影失败",error:t.body}])})).catch((function(t){t&&e.reportError({message:"国庆红包裂变活动-获取电影-"+t.message,error:t}),e.handleError(t)}))},pickMovie:function(t,e){var a=this;try{this.stats("b_movie_3d4pgn58_mc",{movieId:t,custom:{index:e,movieId:t}})}catch(t){}var s=this.data.activityInfo.activityCode;c.checkLogin((function(){a.riskWrapper().then((function(e){c.request().post("/market/assist/bonus/generate.json").header({token:c.$user.token}).send({activityCode:s,avatarUrl:c.$user.avatarUrl||c.getPropSafely("wxUserInfo.userInfo.avatarUrl",c.$user),channelId:c.channelId,movieId:t,nickName:c.$user.nickName||c.getPropSafely("wxUserInfo.userInfo.nickName",c.$user),riskParams:e,token:c.$user.token}).host("api").end().then((function(t){t.body&&t.body.success&&(a.fetchData(),a.requestSubscribe()),t.body&&t.body.errMsg&&a.toast(t.body.errMsg||"支持影片失败，请稍后重试")})).catch((function(t){a.toast("支持影片失败，请稍后重试"),a.reportError([{message:"国庆红包裂变-pick影片失败-"+t.message,error:t}])}))}))}),(function(){a.toast("登陆后才能pick你喜欢的影片哦～")}))},getResult:function(){var t=this,e=this.data.bonusInfo;this.riskWrapper().then((function(a){c.request().post("/market/assist/bonus/lottery/draw.json").header({token:c.$user.token}).send({bonusId:e.bonusId,channelId:c.channelId,token:c.$user.token,riskParams:a}).host("api").end().then((function(e){if(e.body&&e.body.success&&e.body.data){t.setData({showFinallyModal:!0,bonus:e.body.data.bonus});try{0===e.body.data.bonus?t.stats("view","b_movie_9i4x0qww_mv",{type:"no"}):t.stats("view","b_movie_9i4x0qww_mv",{type:"yes"})}catch(t){}}else t.toast(e.body&&e.body.errMsg||"开奖失败")})).catch((function(e){t.toast("开奖失败，请稍后重试"),t.reportError([{message:"国庆红包裂变-开奖失败-"+e.message,error:e}])}))}))},bonusResultTap:function(){var t=this.data.bonus;this.setData({showFinallyModal:!1}),this.fetchData();try{t?this.stats("b_movie_9i4x0qww_mc",{type:"yes"}):this.stats("b_movie_lf1l4qnf_mc")}catch(t){}},assistFriend:function(t){var e=this;this.setData({isObjective:!0}),this.riskWrapper().then((function(a){c.request().post("/market/assist/bonus/assist.json").header({token:c.$user.token}).send({bonusId:t,channelId:c.channelId,nickName:c.$user.nickName||c.getPropSafely("wxUserInfo.userInfo.nickName",c.$user),avatarUrl:c.$user.avatarUrl||c.getPropSafely("wxUserInfo.userInfo.avatarUrl",c.$user),riskParams:a}).host("api").end().then((function(t){if(t.body.success&&t.body.data){if(t.body.data.bonusInfo&&t.body.data.bonusInfo.activityCode&&(e.options.activityCode=t.body.data.bonusInfo.activityCode,e.setData({activityCode:t.body.data.bonusInfo.activityCode})),t.body.data.assistResult){try{e.stats("view","b_movie_6c0arc9d_mv")}catch(t){}e.toast(t.body.data.assistResult.message)}}else e.toast(t.body.errMsg||"助力失败，请稍后重试")})).catch((function(t){e.toast("助力失败，请稍后重试"),e.reportError([{message:"国庆红包裂变-助力失败-"+t.message,error:t}])}))}))},gotoMyActivity:function(){try{this.stats("b_movie_6c0arc9d_mc")}catch(t){}this.setData({isObjective:!1}),this.options.bonusId=void 0,this.fetchData()},onShareAppMessage:function(){var t="/pages/moviepick/index?activityCode="+this.options.activityCode;return this.data.isObjective?t=t+"&userId="+this.options.userId+"&bonusId="+this.options.bonusId:c.$user&&c.$user.token&&c.$user.userId&&this.data.bonusInfo&&this.data.bonusInfo.bonusId&&(t=t+"&userId="+c.$user.userId+"&bonusId="+this.data.bonusInfo.bonusId),{title:"助力国庆影片，瓜分票房红包",path:"pages/movie/index?redirect="+encodeURIComponent(t),imageUrl:"https://obj.pipi.cn/festatic/common/image/d5f73ee4f458a4d2bbc5ba0966270f42.jpg"}},toDraw:function(){var t=this,e=this.data.bonusInfo.bonusId;this.loading(!0);var a=this.selectComponent("#draw-activity");this.riskWrapper().then((function(s){c.request().post("/market/assist/bonus/award/draw.json").send({bonusId:e,channelId:c.channelId,riskParams:s,token:c.$user.token}).header({token:c.$user.token}).host("api").end().then((function(e){e.body&&e.body.success&&e.body.data?(a.setStop(e.body.data.awardId),t.setData({drawResult:e.body.data})):(a.setStop(void 0,!0),t.toast(e.body.errMsg||"抽奖失败")),t.loading(!1)})).catch((function(e){a.setStop(void 0,!0),t.loading(!1),t.toast("抽奖失败"),t.reportError([{message:"国庆红包裂变活动-抽奖失败-"+e.message,error:e}])}))}))},showDrawModal:function(){try{var t=this.data.drawResult;this.stats("view","b_movie_4bjpsjoj_mv",{type:t.name&&"谢谢参与"!==t.name?"yes":"no"})}catch(t){}this.setData({showDrawModal:!0})},closeDrawResultModal:function(){try{this.stats("b_movie_d8o946n1_mc")}catch(t){}this.setData({showDrawModal:!1})},getSharePhoto:function(t,a,s){var o=this;return e(regeneratorRuntime.mark((function e(){var r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!o.shareImageUrl&&!o.drawing){e.next=2;break}return e.abrupt("return");case 2:return r="",e.prev=3,e.next=6,i.default.db.collection("movie-pick-share").doc(a+"-"+t+"-new").get();case 6:r=e.sent,e.next=11;break;case 9:e.prev=9,e.t0=e.catch(3);case 11:r&&r.data&&r.data.filePath?o.downloadPromise(r.data.filePath).catch(o.reportError).then((function(t){return o.shareImageUrl=t,t})):o.getQrcode(t,a,s);case 12:case"end":return e.stop()}}),e,o,[[3,9]])})))()},getQrcode:function(t,e,a){var o=this;(0,s.getWxcode)({pageurl:"/pages/moviepick/index",scene:{bonusId:t,userId:e,activityCode:a},width:166}).then((function(a){o.setData({wxcodeUrl:a}),o.startDrawTask(a,t,e)})).catch((function(t){}))},startDrawTask:function(t,a,s){var r=this;return e(regeneratorRuntime.mark((function e(){var n,u,d,h,l,m,f,p;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r.drawing){e.next=2;break}return e.abrupt("return");case 2:return r.drawing=!0,n=r.data.bonusInfo.pickedMovieInfo,u=n.nm,d=n.img,h=c.$user.nickName||c.getPropSafely("wxUserInfo.userInfo.nickName",c.$user),l=c.$user.avatarUrl||c.getPropSafely("wxUserInfo.userInfo.avatarUrl",c.$user),m=(0,o.getDrawData)(t,h,l,u,d),f={activityId:"81B0F27D62F9AD9EC9213BE6E8B55625",activityKey:"pTDy+u0CNLHYRjpHwn5UYZC7gB8dQEdU",drawData:m},e.next=12,c.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(f).end().catch(r.reportError);case 12:return p=e.sent,h&&l&&i.default.db.collection("movie-pick-share").add({data:{_id:s+"-"+a+"-new",bonusId:a,userId:s,filePath:p.body.data,updatetime:Date.now()}}).then((function(t){if("collection.add:ok"===t.errMsg)return t._id})).catch((function(t){return errorHandler(t)})),e.next=16,r.downloadPromise(p.body.data).catch(r.reportError);case 16:return r.shareImageUrl=e.sent,r.drawing=!1,e.abrupt("return",r.shareImageUrl);case 19:case"end":return e.stop()}}),e,r)})))()},downloadPromise:function(t){return new Promise((function(e,a){/^((http|wxfile):\/\/tmp)/.test(t)?e(t):wx.downloadFile({url:t.replace(/^(http:\/\/)/,"https://"),success:function(t){e(t.tempFilePath)},fail:function(t){a(t)}})}))},showShareImg:function(){var t=this;try{var e=this.data.bonusInfo;this.stats("b_movie_b307um7z_mc",{click_type:e.step>2?"share":"buy"})}catch(t){}c.checkLogin((function(){t.shareImageUrl?t.setData({showShareImg:!0,shareImageUrl:t.shareImageUrl}):(t.loading(!0),t.drawTimer=setInterval((function(){t.drawing||(clearInterval(t.drawTimer),t.loading(!1),t.setData({showShareImg:!0,shareImageUrl:t.shareImageUrl}))}),10))}),(function(){t.toast("登陆后才能pick你喜欢的影片")}))},hideShareImg:function(){try{this.stats("b_movie_hafess9s_mc")}catch(t){}this.setData({showShareImg:!1})},saveShareImg:function(){var t=this;try{this.stats("b_movie_07wf1k0h_mc")}catch(t){}this.shareImageUrl?this.saveImage(this.shareImageUrl):(this.loading(!0),this.drawTimer=setInterval((function(){t.drawing||(clearInterval(t.drawTimer),t.loading(!1),t.saveImage(t.shareImageUrl))}),10))},saveImage:function(t){var e=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.saveImageToPhotosAlbum({filePath:t,success:function(){try{e.stats("view","b_movie_07wf1k0h_mv")}catch(t){}e.toast("保存成功")}})},fail:function(){e.dialogAuth.show({titleText:"授权失败",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.dialogAuth.hide()}},{text:"打开授权",secondary:!1,clickFunc:function(){e.dialogAuth.hide(),wx.openSetting()}}]})}})},gotoUse:function(){var t=this.data.bonusInfo;try{this.stats("b_movie_4bjpsjoj_mc",{type:"yes"})}catch(t){}t.step>=2?c.goto("/pages/movie/index"):wx.navigateTo({url:"/pages/cinemasub/movie?movieId="+t.pickedMovieInfo.id})},gotoUseClose:function(){try{this.stats("b_movie_4bjpsjoj_mc",{type:"no"})}catch(t){}this.setData({showDrawModal:!1})},toHome:function(){c.goto("/pages/movie/index");try{this.stats("b_movie_9i4x0qww_mc",{type:"no"})}catch(t){}},inviteHandler:function(t){var e=this.data.bonusInfo;e&&e.pickMovieId?this.statsHandler(t):this.toast("请先选择支持的影片～")},statsHandler:function(t){var e=t.detail,a=e.val_bid,s=e.val_lab;try{this.stats(a,s)}catch(t){}}};c.MoviePage(h)}();
},{isPage:true,isComponent:true,currentFile:'pages/moviepick/index.js'});require("pages/moviepick/index.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./pages/moviepick/prize-list.wxml','components/_header.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var tEB=e_[x[0]].i
var eFB=e_[x[0]].j
_ai(tEB,x[1],e_,x[0],1,1)
var bGB=_v()
_(r,bGB)
var oHB=_oz(z,0,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],1,52)
_ic(x[2],e_,x[0],e,s,r,gg);
tEB.pop()
eFB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/prize-list.wxml'] = [$gwx6_XC_3, './pages/moviepick/prize-list.wxml'];else __wxAppCode__['pages/moviepick/prize-list.wxml'] = $gwx6_XC_3( './pages/moviepick/prize-list.wxml' );
	;__wxRoute = "pages/moviepick/prize-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/prize-list.js";define("pages/moviepick/prize-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("./components/_time-change"),a=getApp();a.MoviePage({val_cid:"c_movie_opdosmco",data:{drawAwardRecords:[]},onLoad:function(t){var e=this;this.options=t;var o=t.bonusId;a.checkLogin((function(){e.fetchData(o)}),(function(){wx.navigateBack()}))},fetchData:function(o){var r=this;a.request().get("/market/assist/bonus/award/records.json").header({token:a.$user.token}).query({bonusId:o,token:a.$user.token,channelId:a.channelId}).host("api").end().then((function(a){if(a.body&&a.body.success&&a.body.data){var o=a.body.data.drawAwardRecords;o=(o=o||[]).map((function(a){return t({},a,{drawDate:(0,e.getDateOrTime)(a.drawTime)})})),r.setData({drawAwardRecords:o||[]})}else r.toast(a.body.errMsg||"召唤记录获取失败")})).catch((function(t){r.toast("抽奖记录获取失败"),r.reportError([t])}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviepick/prize-list.js'});require("pages/moviepick/prize-list.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./pages/moviepick/rule.wxml','components/_header.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var cLB=e_[x[0]].i
var hMB=e_[x[0]].j
_ai(cLB,x[1],e_,x[0],1,1)
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,0,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB={}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],1,52)
_ic(x[2],e_,x[0],e,s,r,gg);
cLB.pop()
hMB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/rule.wxml'] = [$gwx6_XC_4, './pages/moviepick/rule.wxml'];else __wxAppCode__['pages/moviepick/rule.wxml'] = $gwx6_XC_4( './pages/moviepick/rule.wxml' );
	;__wxRoute = "pages/moviepick/rule";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/rule.js";define("pages/moviepick/rule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_movie_uste2low",data:{content:[]},onLoad:function(t){this.options=t,this.fetchData()},fetchData:function(){var o=this,e=this.options.activityCode;t.request().get("/market/assist/bonus/activity/rules.json").query({activityCode:e,channelId:t.channelId||70001}).host("api").end().then((function(t){t.body&&t.body.success&&t.body.data?o.setData({content:t.body.data}):(o.toast("活动规则获取失败"),o.reportError([{message:"活动规则获取失败"}]))})).catch((function(t){o.toast("活动规则获取失败"),o.reportError([{message:"活动规则获取失败",error:t}])}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviepick/rule.js'});require("pages/moviepick/rule.js");