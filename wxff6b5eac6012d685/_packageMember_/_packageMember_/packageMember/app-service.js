var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packageMember/pages/CtrCityRanking/CtrCityRanking.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"CTR城市排行榜","navigationStyle":"custom","navigationBarTextStyle":"black","enablePullDownRefresh":true};
		__wxAppCode__['packageMember/pages/OpenMembership/OpenMembership.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationStyle":"custom","navigationBarTextStyle":"white"};
		__wxAppCode__['packageMember/pages/agreement/agreement.json'] = {"usingComponents":{}};
		__wxAppCode__['packageMember/pages/brandList/brandList.json'] = {"usingComponents":{},"navigationBarTitleText":"网球记联合会员"};
		__wxAppCode__['packageMember/pages/creditStatement/creditStatement.json'] = {"navigationBarTitleText":"积分明细","usingComponents":{}};
		__wxAppCode__['packageMember/pages/exchangeMembership/exchangeMembership.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationStyle":"custom","navigationBarTextStyle":"white"};
		__wxAppCode__['packageMember/pages/membershipRecord/membershipRecord.json'] = {"usingComponents":{},"navigationBarTitleText":"开通记录"};
		__wxAppCode__['packageMember/pages/mySubscribe/mySubscribe.json'] = {"navigationBarTitleText":"我的订阅","usingComponents":{},"enablePullDownRefresh":true};
		__wxAppCode__['packageMember/pages/profileInfo/profileInfo.json'] = {"navigationBarTitleText":"我的信息","usingComponents":{}};
		__wxAppCode__['packageMember/pages/register/register.json'] = {"navigationBarTitleText":"网协会员注册","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['packageMember/chunk_0',['packageMember/pages/CtrCityRanking/CtrCityRanking',]],['packageMember/chunk_1',['packageMember/pages/OpenMembership/OpenMembership',]],['packageMember/chunk_2',['packageMember/pages/agreement/agreement',]],['packageMember/chunk_3',['packageMember/pages/brandList/brandList',]],['packageMember/chunk_4',['packageMember/pages/creditStatement/creditStatement',]],['packageMember/chunk_5',['packageMember/pages/exchangeMembership/exchangeMembership',]],['packageMember/chunk_6',['packageMember/pages/membershipRecord/membershipRecord',]],['packageMember/chunk_7',['packageMember/pages/mySubscribe/mySubscribe',]],['packageMember/chunk_8',['packageMember/pages/profileInfo/profileInfo',]],['packageMember/chunk_9',['packageMember/pages/register/register',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx15();$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/image/fdImg/img_left_b.png'])
Z([3,'#fff'])
Z([3,'CTR城市排行榜'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#2E4B01']])
Z([[7],[3,'isShowNavi']])
Z([3,'rankingContainer'])
Z([[2,'!='],[[7],[3,'dataType']],[1,3]])
Z([[7],[3,'province']])
Z(z[7])
Z(z[7])
Z([[7],[3,'rankingList']])
Z([3,'index'])
Z([[2,'<='],[[2,'+'],[[7],[3,'index']],[1,1]],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'rankingList']],[3,'length']],[1,0]],[[2,'!='],[[7],[3,'dataType']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./packageMember/pages/CtrCityRanking/CtrCityRanking.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var oB=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',5,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
var cI=_v()
_(xC,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,12,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,10,oJ,e,s,gg,cI,'item','index','index')
var oH=_v()
_(xC,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/CtrCityRanking/CtrCityRanking.wxml'] = [$gwx15_XC_0, './packageMember/pages/CtrCityRanking/CtrCityRanking.wxml'];else __wxAppCode__['packageMember/pages/CtrCityRanking/CtrCityRanking.wxml'] = $gwx15_XC_0( './packageMember/pages/CtrCityRanking/CtrCityRanking.wxml' );
	;__wxRoute = "packageMember/pages/CtrCityRanking/CtrCityRanking";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/CtrCityRanking/CtrCityRanking.js";define("packageMember/pages/CtrCityRanking/CtrCityRanking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),i=getApp();Page({data:{childList:[],dataType:"",currentChild:"",currentRank:"",areaShow:"",province:"",city:"",tagList:[{title:"男单",isSel:!0},{title:"女单"},{title:"男双"},{title:"女双"}],currentTag:"男单",searchStr:"",current:1,hasMoreData:!0,rankingList:[],cityList:[{city:"北京",province:"北京"},{city:"上海",province:"上海"},{city:"天津",province:"天津"},{city:"广东",province:"广东"},{city:"四川",province:"四川"}]},selDataForCity:function(t){var a=t.currentTarget.dataset.index,i=this.data.cityList[a],e=i.city,n=i.province;console.log(e),console.log(n);var r=this.dealProvinceAndCity(n,e);console.log(r),this.setData({areaShow:r.province+r.city,province:r.province,city:r.city,current:1}),this.getDataList(!0)},gotoCtrSupport:function(t){"2"==t.currentTarget.dataset.type?this.contact():a.gotoTxc(148796)},getCurrentRank:function(){this.data.currentRank="";var e=this.data.currentTag.substring(0,3),n=this.data.currentTag.substring(3),r=this.data.currentChild.idNumber,s=this.data.province?this.data.province:this.data.city,c=this.data.city;if(c){var o=i.globalData.url+"tp-base/api/mini-city-ranking/myRanking/"+r+"/"+s+"/"+c+"/"+e+"/"+n,d=this;a.requestGet(o,{},(function(a){200==a.data.code?a.data.data&&d.setData({currentRank:a.data.data}):t.showFaileAction(a.data.msg)}))}},selChildAction:function(t){var a=t.currentTarget.dataset.index;this.data.childList.forEach((function(t,i){t.isSel=a==i}));this.setData({childList:this.data.childList,currentChild:this.data.childList[a]})},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,i=a[0],e="";a.length>=2&&(e=a[1]);var n=this.dealProvinceAndCity(i,e);this.setData({areaShow:n.province+n.city,province:n.province,city:n.city,current:1}),this.getDataList(!0)},dealProvinceAndCity:function(t,a){var i={province:t,city:a};return t.includes("省")||t.includes("市")?t.includes("黑龙江")?i.province=t.substring(0,3):i.province=t.substring(0,2):t.includes("北京")||t.includes("上海")||t.includes("天津")||t.includes("重庆")||t.includes("市")||t.includes("香港")||t.includes("澳门")?i.city="":t.includes("内蒙古")?i.province=t.substring(0,3):(t.includes("广西")||t.includes("西藏")||t.includes("宁夏")||t.includes("新疆"))&&(i.province=t.substring(0,2)),a.includes("市")&&(i.city=a.replace("市","")),i},searchAction:function(t){this.data.searchStr=t.detail.value,this.data.current=1,this.getDataList()},selTagAction:function(t){var a=t.currentTarget.dataset.index;if(this.data.tagList[a].title!=this.data.currentTag){var i="";this.data.tagList.forEach((function(t,e){t.isSel=!1,a==e&&(t.isSel=!0,i=t.title)})),this.data.currentTag=i;this.setData({tagList:this.data.tagList,currentTag:this.data.currentTag,current:1}),this.getDataList()}},onPageScroll:function(t){t.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},getChildRank:function(){var e=wx.getStorageSync("openId"),n=this;a.requestGet(i.globalData.url+"tp-base/api/mini-member-info/myChild/"+e,{},(function(a){if(console.log("孩子列表=====>",a),200==a.data.code){var i=a.data.data?a.data.data:[];i.length>0&&(i.forEach((function(t,a){t.isSel=0==a})),n.setData({childList:i,currentChild:i[0]}))}else t.showFaileAction(a.data.msg)}))},getDataList:function(e){if(this.data.province){var n=this.data.currentTag,r="",s="";"男单"==n?(r="S",s="M"):"女单"==n?(r="S",s="F"):"男双"==n?(r="D",s="M"):"女双"==n&&(r="D",s="F");var c={rankProvince:this.data.province,keywords:this.data.searchStr,current:this.data.current,itemType:r,itemGroup:s,bigItem:!0},o=this;console.log("=参数===>",c),a.requestGet(i.globalData.url+"ywh-statistical/api/ctrRanking/list",c,(function(a){if(console.log("当前获取的数据==》",a),200==a.data.code){var i=a.data.data.page.records?a.data.data.page.records:[];1==o.data.current&&(o.data.rankingList=[]);var e=o.data.rankingList.concat(i);o.setData({tagList:o.data.tagList,rankingList:e}),a.data.data.page.current===a.data.data.page.pages?o.data.hasMoreData=!1:a.data.data.page.current<a.data.data.page.pages&&(o.data.hasMoreData=!0),console.log("打印---》》》》》》》》》》》》",o.data.dataType)}else t.showFaileAction(a.data.msg)}))}},onLoad:function(t){var a=wx.getStorageSync("city"),i=wx.getStorageSync("province"),e=wx.getStorageSync("myData");e&&!i&&(i=e.province,"2"==e.gender&&this.setData({currentTag:"女单"}));var n=this.dealProvinceAndCity(i,a);this.setData({areaShow:n.province+n.city,province:n.province,city:n.city}),this.getDataList(!0),this.getChildRank()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),this.getDataList(!0),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/CtrCityRanking/CtrCityRanking.js'});require("packageMember/pages/CtrCityRanking/CtrCityRanking.js");$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'customBackAction'])
Z([1,true])
Z([[2,'?:'],[[2,'||'],[[2,'>'],[[6],[[7],[3,'vipData']],[3,'plusLevel']],[1,0]],[[6],[[7],[3,'vipData']],[3,'cardName']]],[1,'续费会员'],[1,'开通会员']])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'vipItemBg'])
Z([3,'vipIndex'])
Z([3,'vipItem'])
Z([[6],[[7],[3,'vipItemDetails']],[3,'vipItem']])
Z([3,'vipindex'])
Z([3,'selVipItemDetail'])
Z([3,'vipItemDetail'])
Z([[7],[3,'vipIndex']])
Z([a,[3,'border:'],[[2,'?:'],[[6],[[7],[3,'vipItem']],[3,'sel']],[1,'3rpx solid #C8A670'],[1,'1rpx solid #E0E0E0']],[3,';background-color:'],[[2,'?:'],[[6],[[7],[3,'vipItem']],[3,'sel']],[1,'#FCF6ED'],[1,'#FAFAFA']],[3,';']])
Z([[6],[[7],[3,'vipItem']],[3,'subscript']])
Z(z[16])
Z([[6],[[7],[3,'vipItem']],[3,'originPrice']])
Z([[6],[[7],[3,'vipItemDetails']],[3,'equitiesPath']])
Z([[2,'>'],[[6],[[7],[3,'currentVipItem']],[3,'plusLevel']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./packageMember/pages/OpenMembership/OpenMembership.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var oR=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'bindcustomBackAction',1,'isBackBtnAction',2,'navTitle',3,'navTitleColor',4,'showNavi',5],[],e,s,gg)
_(r,oR)
var fS=_n('view')
_rz(z,fS,'class',7,e,s,gg)
var hU=_v()
_(fS,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'view',['bind:tap',12,'class',1,'data-index',2,'style',3],[],oX,cW,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,16,oX,cW,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,17,oX,cW,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,18,oX,cW,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,t1)
return lY
}
hU.wxXCkey=2
_2z(z,10,oV,e,s,gg,hU,'vipItem','vipIndex','vipindex')
var cT=_v()
_(fS,cT)
if(_oz(z,19,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(r,fS)
var xQ=_v()
_(r,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/OpenMembership/OpenMembership.wxml'] = [$gwx15_XC_1, './packageMember/pages/OpenMembership/OpenMembership.wxml'];else __wxAppCode__['packageMember/pages/OpenMembership/OpenMembership.wxml'] = $gwx15_XC_1( './packageMember/pages/OpenMembership/OpenMembership.wxml' );
	;__wxRoute = "packageMember/pages/OpenMembership/OpenMembership";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/OpenMembership/OpenMembership.js";define("packageMember/pages/OpenMembership/OpenMembership.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),e=require("../../../utils/util");Page({data:{isShowNavi:!1,dealBtnSel:!0,vipList:[],currentVipItem:{},vipItemDetails:[]},plusItemListAction:function(a){var i=a.currentTarget.dataset.index;console.log("this.data.plusLevel = ",this.data.plusLevel),console.log("index = ",i);var n=this.data.myData;0==i?wx.navigateTo({url:"/packageMember/pages/mySubscribe/mySubscribe"}):1==i?this.data.vipData.plusLevel>0?e.requestGet(getApp().globalData.url+"tp-base/api/customermemberinfo/findByVendorIdAndOpenId",{vendorId:"CTJ",wxOpenid:n.wxOpenid},(function(t){console.log(t.data.data);var a=t.data.data;if(null!=a&&a.length>0){console.log(a);var i=[],o=[];i.push(n.realName),o.push(n.wxOpenid);for(var s=0;s<a.length&&!(s>4);s++)i.push(a[s].name),o.push(a[s].idNumber);wx.showActionSheet({alertText:"选择要查看的选手",itemList:i,success:function(t){var a=t.tapIndex,i="";i=0==a?"https://www.tennisplus.com.cn/annual?openId="+o[0]+"&year=2024":"https://www.tennisplus.com.cn/annual?openId="+o[0]+"&idNumber="+o[a]+"&year=2024",e.requestGet(getApp().globalData.url+"ywh-statistical/api/statplayerannual/generateAnnualReportByOpenid",{year:2024,openId:n.wxOpenid,idNumber:""},(function(t){console.log(t.data.data),e.gotoLink(i,"WEB","年度报告","ANNUAL2024")}))},fail:function(t){console.log(t.errMsg)}})}else wx.showModal({title:"提示",content:"显示"+n.realName+"的年度报告",showCancel:!1,success:function(t){var a;a="https://www.tennisplus.com.cn/annual?openId="+n.wxOpenid+"&year=2024",e.requestGet(getApp().globalData.url+"ywh-statistical/api/statplayerannual/generateAnnualReportByOpenid",{year:2024,openId:n.wxOpenid},(function(t){console.log(t.data.data),e.gotoLink(a,"WEB","年度报告","ANNUAL2024")}))}})})):t.showFaileAction("请先开通/续费会员"):3==i?wx.navigateTo({url:"/packageShop/pages/shopList/shopList"}):this.memberHelp()},selVipItemDetail:function(t){var e=t.currentTarget.dataset.index;this.data.vipItemDetails.vipItem.forEach((function(t,a){t.sel=e==a}));this.setData({vipItemDetails:this.data.vipItemDetails})},vipItemAction:function(t){var e=t.currentTarget.dataset.index,a={vipItem:this.data.vipList[e].renewList,equitiesPath:this.data.vipList[e].equitiesPath};this.data.vipList.forEach((function(t,a){t.sel=e==a}));this.setData({vipList:this.data.vipList,currentVipItem:this.data.vipList[e],vipItemDetails:a})},checkUserInfo:function(){var t=this.data.myData;return!!(t.idNumber&&t.mobile&&t.realName&&t.gender&&t.province)||(wx.showModal({title:"提示",content:"需完善姓名、手机号、证件号、性别、省份信息后开通会员",showCancel:!1,complete:function(t){t.confirm&&wx.navigateTo({url:"/pages/profile/profile"})}}),!1)},exchangeAction:function(){if(this.data.dealBtnSel){if(this.checkUserInfo()){this.data.currentVipItem.id,this.data.currentVipItem.name;wx.navigateTo({url:"../../pages/exchangeMembership/exchangeMembership"})}}else t.showFaileAction("请先勾选用户协议")},plusInfoInit:function(){var t=this;e.requestGet(getApp().globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(e){console.log("会员信息:",e),e.data.data&&(wx.setStorageSync("vipData",e.data.data),t.setData({vipData:e.data.data}))}))},payVipAction:function(t){var a=this,i=wx.getStorageSync("openId"),n=Date.now();e.requestGet(getApp().globalData.url+"ywh-admin/api/orderinfo/payByType",{renewId:t,openId:i,orderType:"plusVip",tournamentId:n},(function(t){console.log("提交订单返回信息：",t),wx.requestPayment({timeStamp:t.data.data.timeStamp,nonceStr:t.data.data.nonceStr,package:t.data.data.package+"",signType:"MD5",paySign:t.data.data.paySign,success:function(t){wx.showToast({title:"支付成功",icon:"success",duration:2e3}),setTimeout((function(){a.plusInfoInit(),a.getVipDataList()}),500)},fail:function(t){console.log("err--\x3e",t),wx.showToast({title:"requestPayment:fail cancel"==t.errMsg?"取消支付":"支付失败",icon:"error",duration:2e3})}})}))},renewalAction:function(){if(this.data.dealBtnSel){if(this.checkUserInfo()){var e={};if(this.data.currentVipItem.renewList.forEach((function(t){t.sel&&(e=t)})),e)if(e.currentPrice<=0)t.showFaileAction("无法购买价格为0的商品");else{var a=this,i=this.data.vipData.plusLevel>0?"是否确定续费会员？":"是否确定开通会员？",n=this.data.vipData.plusLevel>0?"暂不续费":"暂不开通",o=this.data.vipData.plusLevel>0?"立即续费":"立即开通";wx.showModal({title:"温馨提示",content:i,cancelText:n,confirmText:o,complete:function(t){t.confirm&&a.payVipAction(e.id)}})}else t.showFaileAction("请选择套餐")}}else t.showFaileAction("请先勾选用户协议")},memberRecord:function(){wx.navigateTo({url:"../../pages/membershipRecord/membershipRecord"})},dealInfo:function(){console.log("协议内容"),e.gotoTxc(160386)},dealSel:function(){this.setData({dealBtnSel:!this.data.dealBtnSel})},onPageScroll:function(t){var e=!1;t.scrollTop>getApp().globalData.statusBarHeight?(e=!0,wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(e=!1,wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"})),this.setData({isShowNavi:e})},customBackAction:function(){wx.navigateBack()},getVipDataList:function(){var a=this;e.requestGet(getApp().globalData.url+"tp-base/api/blade-member-card/list",{},(function(e){if(console.log("会员列表---\x3e",e),200==e.data.code){var i=e.data.data,n={},o={};i.forEach((function(t){1==t.normal?(t.sel=!0,n={vipItem:t.renewList,equitiesPath:t.equitiesPath},o=t):t.sel=!1,t.renewList.forEach((function(t,e){t.sel=0==e}))})),a.setData({vipList:i,currentVipItem:o,vipItemDetails:n})}else t.showFaileAction(e.data.msg)}))},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight}),this.getVipDataList()},onReady:function(){},onShow:function(){var t=this;e.requestGet(getApp().globalData.url+"tp-base/api/profile/getuser",{},(function(e){console.log("getUserProfile",e),e.data.data&&wx.setStorageSync("myData",e.data.data);var a=e.data.data;console.log(a),a.mobileFormat=a.mobile.substring(0,4)+"***"+a.mobile.substring(7,11);var i=wx.getStorageSync("vipData");t.setData({myData:a,vipData:i})}))},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/OpenMembership/OpenMembership.js'});require("packageMember/pages/OpenMembership/OpenMembership.js");$gwx15_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_2 || [];
function gz$gwx15_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_2=true;
var x=['./packageMember/pages/agreement/agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/agreement/agreement.wxml'] = [$gwx15_XC_2, './packageMember/pages/agreement/agreement.wxml'];else __wxAppCode__['packageMember/pages/agreement/agreement.wxml'] = $gwx15_XC_2( './packageMember/pages/agreement/agreement.wxml' );
	;__wxRoute = "packageMember/pages/agreement/agreement";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/agreement/agreement.js";define("packageMember/pages/agreement/agreement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){this.setData({src:"http://www.tennisplus.com.cn"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/agreement/agreement.js'});require("packageMember/pages/agreement/agreement.js");$gwx15_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
function gz$gwx15_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_3=true;
var x=['./packageMember/pages/brandList/brandList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/brandList/brandList.wxml'] = [$gwx15_XC_3, './packageMember/pages/brandList/brandList.wxml'];else __wxAppCode__['packageMember/pages/brandList/brandList.wxml'] = $gwx15_XC_3( './packageMember/pages/brandList/brandList.wxml' );
	;__wxRoute = "packageMember/pages/brandList/brandList";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/brandList/brandList.js";define("packageMember/pages/brandList/brandList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/brandList/brandList.js'});require("packageMember/pages/brandList/brandList.js");$gwx15_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
function gz$gwx15_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'item_fen'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ascredit']],[1,'0']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ascredit']],[1,'1']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_4=true;
var x=['./packageMember/pages/creditStatement/creditStatement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_4_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_n('view')
_rz(z,tEB,'class',3,oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,4,oBB,cAB,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,5,oBB,cAB,gg)){bGB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(lCB,tEB)
return lCB
}
h9.wxXCkey=2
_2z(z,1,o0,e,s,gg,h9,'item','index','index')
}
else{c8.wxVkey=2
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/creditStatement/creditStatement.wxml'] = [$gwx15_XC_4, './packageMember/pages/creditStatement/creditStatement.wxml'];else __wxAppCode__['packageMember/pages/creditStatement/creditStatement.wxml'] = $gwx15_XC_4( './packageMember/pages/creditStatement/creditStatement.wxml' );
	;__wxRoute = "packageMember/pages/creditStatement/creditStatement";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/creditStatement/creditStatement.js";define("packageMember/pages/creditStatement/creditStatement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../../utils/util");Page({data:{current:1,list:[],hasMoreData:!0},getDataList:function(){var e=wx.getStorageSync("openId"),s=this;t.requestGet(a.globalData.url+"tp-base/api/bladeintegradetail/list1",{belongsId:e,current:s.data.current,size:20},(function(a){if(console.log("westson-----\x3e>>",a),200==a.data.code){var t=a.data.data.records;1==s.data.current&&(s.data.list=[]);var e=s.data.list.concat(t);s.setData({list:e}),a.data.data.current===a.data.data.pages?s.data.hasMoreData=!1:a.data.data.current<a.data.data.pages&&(s.data.hasMoreData=!0)}else s.setData({noData:"暂无明细"})}))},onLoad:function(a){this.getDataList()},onShow:function(){},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/creditStatement/creditStatement.js'});require("packageMember/pages/creditStatement/creditStatement.js");$gwx15_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
function gz$gwx15_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'customBackAction'])
Z([1,true])
Z([3,'积分兑换'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([[7],[3,'showAlert']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_5=true;
var x=['./packageMember/pages/exchangeMembership/exchangeMembership.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_5_1()
var oJB=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'bindcustomBackAction',1,'isBackBtnAction',2,'navTitle',3,'navTitleColor',4,'showNavi',5],[],e,s,gg)
_(r,oJB)
var xIB=_v()
_(r,xIB)
if(_oz(z,7,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/exchangeMembership/exchangeMembership.wxml'] = [$gwx15_XC_5, './packageMember/pages/exchangeMembership/exchangeMembership.wxml'];else __wxAppCode__['packageMember/pages/exchangeMembership/exchangeMembership.wxml'] = $gwx15_XC_5( './packageMember/pages/exchangeMembership/exchangeMembership.wxml' );
	;__wxRoute = "packageMember/pages/exchangeMembership/exchangeMembership";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/exchangeMembership/exchangeMembership.js";define("packageMember/pages/exchangeMembership/exchangeMembership.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{showAlert:!1,list:[]},bottomExchangeAction:function(){var e=wx.getStorageSync("openId"),o={id:this.data.currentItem.id,openId:e},n=this;a.post(getApp().globalData.url+"tp-base/api/blade-member-card/exChange",o,(function(a){if(console.log("兑换：",a),200==a.data.code){n.data.myData.totalIntegral-=n.data.currentItem.point,wx.setStorageSync("myData",n.data.myData),n.setData({showAlert:!1,myData:n.data.myData});var e=getCurrentPages();e[e.length-2].getVipDataList(),n.plusInfoInit(),t.showSucAction("兑换成功")}else t.showFaileAction(a.data.msg)}))},catchtouchmove:function(){return this.data.showAlert},exchangeBtnAction:function(a){var e=a.currentTarget.dataset.point,o=a.currentTarget.dataset.cardname,n=a.currentTarget.dataset.title,i=a.currentTarget.dataset.id;if(this.data.myData.totalIntegral<e)t.showFaileAction("积分不足");else{var r={point:e,cardName:o,title:n,id:i};this.setData({showAlert:!0,currentItem:r})}},hideAlertView:function(){this.setData({showAlert:!1})},customBackAction:function(){wx.navigateBack()},onPageScroll:function(t){var a=!1;t.scrollTop>getApp().globalData.statusBarHeight?(a=!0,wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(a=!1,wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"})),this.setData({isShowNavi:a})},getList:function(){var e=this;a.requestGet(getApp().globalData.url+"tp-base/api/blade-member-card/exChangelist",{},(function(a){console.log("积分兑换会员列表---\x3e",a),200==a.data.code?e.setData({list:a.data.data}):t.showFaileAction(a.data.msg)}))},plusInfoInit:function(){var t=this;a.requestGet(getApp().globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(a){console.log("会员信息:",a),a.data.data&&(wx.setStorageSync("vipData",a.data.data),t.setData({vipData:a.data.data}))}))},onLoad:function(t){this.getList()},onReady:function(){},onShow:function(){var t=wx.getStorageSync("myData"),a=wx.getStorageSync("vipData");this.setData({myData:t,vipData:a})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/exchangeMembership/exchangeMembership.js'});require("packageMember/pages/exchangeMembership/exchangeMembership.js");$gwx15_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
function gz$gwx15_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_6=true;
var x=['./packageMember/pages/membershipRecord/membershipRecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_6_1()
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
;g="$gwx15_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/membershipRecord/membershipRecord.wxml'] = [$gwx15_XC_6, './packageMember/pages/membershipRecord/membershipRecord.wxml'];else __wxAppCode__['packageMember/pages/membershipRecord/membershipRecord.wxml'] = $gwx15_XC_6( './packageMember/pages/membershipRecord/membershipRecord.wxml' );
	;__wxRoute = "packageMember/pages/membershipRecord/membershipRecord";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/membershipRecord/membershipRecord.js";define("packageMember/pages/membershipRecord/membershipRecord.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../../utils/fdUtil"),e=require("../../../utils/util");Page({data:{current:1,list:[],hasMoreData:!0},getDataList:function(){wx.getStorageSync("openId");var s=this;e.requestGet(a.globalData.url+"tp-base/api/member-renew-info/list",{current:s.data.current,size:20},(function(a){if(console.log("westson-----\x3e>>",a),200==a.data.code){var e=a.data.data.records;1==s.data.current&&(s.data.list=[]);var o=s.data.list.concat(e);s.setData({list:o}),a.data.data.current===a.data.data.pages?s.data.hasMoreData=!1:a.data.data.current<a.data.data.pages&&(s.data.hasMoreData=!0)}else t.showFaileAction(a.data.msg)}))},onLoad:function(a){this.getDataList()},onShow:function(){},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/membershipRecord/membershipRecord.js'});require("packageMember/pages/membershipRecord/membershipRecord.js");$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'expirationDate']])
Z([[2,'!'],[[7],[3,'offiaccountOpenid']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./packageMember/pages/mySubscribe/mySubscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var oNB=_n('view')
_rz(z,oNB,'class',0,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,1,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,2,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/mySubscribe/mySubscribe.wxml'] = [$gwx15_XC_7, './packageMember/pages/mySubscribe/mySubscribe.wxml'];else __wxAppCode__['packageMember/pages/mySubscribe/mySubscribe.wxml'] = $gwx15_XC_7( './packageMember/pages/mySubscribe/mySubscribe.wxml' );
	;__wxRoute = "packageMember/pages/mySubscribe/mySubscribe";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/mySubscribe/mySubscribe.js";define("packageMember/pages/mySubscribe/mySubscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=getApp(),t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{hasMoreData:!1,currentList:[],current:1,curTabId:0,openId:"",personalNoticeList:"",systemNoticeList:[],isShowNewOnly:!0,proviList:[{title:"省份订阅",name:[{nameTitle:"全部",isSel:!1}]},{title:"A B C F G ",name:[{nameTitle:"北京",isSel:!1},{nameTitle:"安徽",isSel:!1},{nameTitle:"福建",isSel:!1},{nameTitle:"广东",isSel:!1},{nameTitle:"广西",isSel:!1},{nameTitle:"重庆",isSel:!1},{nameTitle:"贵州",isSel:!1},{nameTitle:"甘肃",isSel:!1}]},{title:"H J",name:[{nameTitle:"河北",isSel:!1},{nameTitle:"吉林",isSel:!1},{nameTitle:"黑龙江",isSel:!1},{nameTitle:"江苏",isSel:!1},{nameTitle:"江西",isSel:!1},{nameTitle:"河南",isSel:!1},{nameTitle:"湖北",isSel:!1},{nameTitle:"湖南",isSel:!1},{nameTitle:"海南",isSel:!1}]},{title:"L N Q S",name:[{nameTitle:"山西",isSel:!1},{nameTitle:"内蒙古",isSel:!1},{nameTitle:"辽宁",isSel:!1},{nameTitle:"上海",isSel:!1},{nameTitle:"山东",isSel:!1},{nameTitle:"四川",isSel:!1},{nameTitle:"陕西",isSel:!1},{nameTitle:"青海",isSel:!1},{nameTitle:"宁夏",isSel:!1}]},{title:"T X Y Z",name:[{nameTitle:"天津",isSel:!1},{nameTitle:"浙江",isSel:!1},{nameTitle:"云南",isSel:!1},{nameTitle:"西藏",isSel:!1},{nameTitle:"新疆",isSel:!1},{nameTitle:"其他",isSel:!1}]}]},tapProvince:function(e){var a=wx.getStorageSync("vipData");if(a){if(!(new Date(a.expirationDate)>new Date&&a.plusLevel>=1))return a.cardName&&-1==a.plusLevel?void t.showFaileAction("请先续费会员"):void t.showFaileAction("请先开通会员");var i=e.currentTarget.dataset.province,s=e.currentTarget.dataset.titleidx,n=e.currentTarget.dataset.nameidx;"全部"==i?this.data.proviList.forEach((function(e){e.name.forEach((function(e){e.isSel=!1}))})):this.data.proviList[0].name[0].isSel=!1,this.data.proviList[s].name[n].isSel=!this.data.proviList[s].name[n].isSel;this.setData({proviList:this.data.proviList});var l=[];this.data.proviList.forEach((function(e){e.name.forEach((function(e){e.isSel&&l.push(e.nameTitle)}))}));var o=l.join(",");console.log("最终数据：",o),this.uploadProvince(o)}else t.showFaileAction("请先开通会员")},uploadProvince:function(t){a.post(e.globalData.url+"tp-base/api/membersubscriberelation/save",{subscribeType:"PROVINCE",subscribeContent:t,subscribeFlag:"Y"},(function(e){console.log("提交订阅城市========+>>>>>",e)}))},bindload:function(e){console.log("bindload======>>>>>>>>",e)},binderror:function(e){console.log("======binderror>>>>>>>>",e)},moreMemberAction:function(){wx.navigateTo({url:"/partner/pages/My/Membervip/Membervip"})},joinPlus:function(e){null!=this.data.myData&&null!=this.data.myData.mobile&&""!=this.data.myData.mobile?wx.navigateTo({url:"../../../packageMember/pages/OpenMembership/OpenMembership"}):wx.showModal({content:"请您在个人资料中完善手机号信息，再申请开通plus会员",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){e.confirm&&wx.navigateTo({url:"/pages/profile/profile"})}})},onLoad:function(t){console.log("onload");var i=this;a.requestGet(e.globalData.url+"tp-base/api/membersubscriberelation/list",{subscribeType:"PROVINCE",current:1,size:100},(function(e){if(console.log("获取订阅城市========+>>>>>",e),200==e.data.code){var t=e.data.data.records;if(t&&t.length>0){var a=t[0].subscribeContent;i.data.proviList.forEach((function(e){e.name.forEach((function(e){a.includes(e.nameTitle)?e.isSel=!0:e.isSel=!1}))})),i.setData({proviList:i.data.proviList})}}}))},xiaoxi:function(t){var i=t.currentTarget.dataset.item;"TOUR"!==i.linkType?(a.post(e.globalData.url+"tp-base/api/profile/updateNotice",{id:i.id},(function(e){})),a.gotoLink(i.linkUrl,i.linkType,i.title,"")):wx.navigateTo({url:"/pages/xiaoxi/xiaoxi?item="+JSON.stringify(i)})},onShow:function(){var t=this;a.requestGet(e.globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(e){console.log("会员信息:",e),e.data.data&&(wx.setStorageSync("vipData",e.data.data),t.setData({offiaccountOpenid:e.data.data.offiaccountOpenid}))})),this.getMessageList();var i=wx.getStorageSync("myData");this.setData({myData:i});var s=wx.getStorageSync("vipData");if(s){var n="",l="";new Date(s.expirationDate)>new Date&&s.plusLevel>=1?n="会员中心":s.cardName&&-1==s.plusLevel?(n="立即续费",l="已过期"):n="开通会员",this.setData({plusButtonName:n,expirationDate:s.expirationDate?s.expirationDate:"",plusLevel:s.plusLevel,vipName:s.cardName,vipDateName:l})}},switchChange:function(){var e=this.data.isShowNewOnly;e=!e,this.setData({isShowNewOnly:e}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},getMessageList:function(){var t=this,i=wx.getStorageSync("openId");this.setData({openId:i});var s={openId:this.data.openId,isShowNewOnly:this.data.isShowNewOnly?"Y":"N"},n=this.data.curTabId;0==n||(1==n?s.messageType="TOUR":2==n?s.messageType="CLUB":3==n&&(s.type="SYSTEM")),s.size=10,s.current=this.data.current,a.requestGet(e.globalData.url+"tp-base/api/profile/getnoticeByTypePage",s,(function(e){!function(e,t,a){var i=e.data.currentList,s=1,n=!0;1===e.data.current&&(i=[]);var l=t;if("{}"!=JSON.stringify(a.data.data)&&(a.data.data.current===a.data.data.pages?(n=!1,s=a.data.data.current):a.data.data.current<a.data.data.pages&&(n=!0,s=a.data.data.current+1)),"[]"!=JSON.stringify(l))for(var o=0;o<l.length;o++)for(var r=0;r<i.length;r++)if(l[o].id===i[r].id){i.splice(r,1);break}i=i.concat(l),e.data.hasMoreData=n,e.setData({hasMoreData:n,current:s,currentList:i})}(t,e.data.data.records,e)}))},deleteDialog:function(t){var i=this;wx.showModal({content:"确认删除消息？",success:function(s){s.confirm&&a.post(e.globalData.url+"tp-base/api/profile/deleteNotice",{id:t.currentTarget.dataset.id},(function(e){i.getMessageList()}))}})},memberHelp:function(){a.gotoLink("https://www.tennisplus.com.cn/#/integrate/site/help01/144","WEB","会员介绍",175)},switch:function(e){var t=e.currentTarget.dataset.type;this.setData({curTabId:t}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},onPullDownRefresh:function(){console.log("下拉。。。"),this.getMessageList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData&&this.getMessageList()}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/mySubscribe/mySubscribe.js'});require("packageMember/pages/mySubscribe/mySubscribe.js");$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./packageMember/pages/profileInfo/profileInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = [$gwx15_XC_8, './packageMember/pages/profileInfo/profileInfo.wxml'];else __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = $gwx15_XC_8( './packageMember/pages/profileInfo/profileInfo.wxml' );
	;__wxRoute = "packageMember/pages/profileInfo/profileInfo";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/profileInfo/profileInfo.js";define("packageMember/pages/profileInfo/profileInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),a=require("../../../utils/util.js");Page({data:{arrySex:[{id:1,value:"选手"},{id:2,value:"家长"},{id:0,value:"教练"}],region:[],customItem:"全部",userInfo:{}},onLoad:function(e){var a=this;wx.getUserInfo({success:function(e){a.setData({userInfo:e.userInfo})}})},getPhoneNumber:function(e){console.log(e)},getUserProfile:function(e){console.log("getUserProfile");var a=this;wx.getUserProfile({desc:"使用微信的个人信息",lang:"zh_CN",success:function(e){console.log(e);var t=a.data.userInfo;t.nickName=e.userInfo.nickName,t.avatarUrl=e.userInfo.avatarUrl,a.setData({userInfo:t}),console.log(e.userInfo.avatarUrl)}})},getUserInfo:function(){var t=this;a.requestGet(e.globalData.url+"tp-base/api/profile/getuser",{openId:this.data.openId},(function(e){var a=e.data.data,i=t.data.region;i[0]=a.province,i[1]=a.city,i[2]=a.district,t.setData({userInfo:a,region:i})}))},saveUser:function(){var t=this;a.post(e.globalData.url+"tp-base/api/profile/updateUser",t.data.userInfo,(function(e){200==e.data.code?(wx.setStorageSync("profile",t.data.userInfo),wx.showToast({title:"修改成功",icon:"none"}),wx.navigateBack({delta:0})):wx.showToast({title:"修改失败",icon:"none"})}))},bindDateChangeBirthday:function(e){var a=this.data.userInfo;console.log("picker发送选择改变，携带值为",e.detail.value),a.birthday=e.detail.value,this.setData({userInfo:a})},bindRegionChange:function(e){console.log("picker发送选择改变，携带值为",e.detail.value);var a=this.data.userInfo;a.province=e.detail.value[0],a.city=e.detail.value[1],a.district=e.detail.value[2],this.setData({region:e.detail.value,userInfo:a})},editProfile:function(e){var a=e.detail.value,t=e.currentTarget.dataset.types,i=this.data.userInfo;console.log(t),"realName"==t?i.realName=a:"province"==t?i.province=a:"city"==t?i.city=a:"mobile"==t?i.mobile=a:"idType"==t?i.idType=a:"idNumber"==t?i.idNumber=a:"nationality"==t?i.nationality=a:"birthday"==t?i.birthday=a:"gripType"==t?i.gripType=a:"brief"==t&&(i.brief=a),this.setData({userInfo:i})},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/profileInfo/profileInfo.js'});require("packageMember/pages/profileInfo/profileInfo.js");$gwx15_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_9 || [];
function gz$gwx15_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_9=true;
var x=['./packageMember/pages/register/register.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/register/register.wxml'] = [$gwx15_XC_9, './packageMember/pages/register/register.wxml'];else __wxAppCode__['packageMember/pages/register/register.wxml'] = $gwx15_XC_9( './packageMember/pages/register/register.wxml' );
	;__wxRoute = "packageMember/pages/register/register";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/register/register.js";define("packageMember/pages/register/register.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{agree:!1},checkChange:function(n){this.setData({agree:n.detail.value[0]})},regsBtn:function(n){this.data.agree?wx.navigateTo({url:"/packageMember/pages/profileInfo/profileInfo"}):wx.showToast({title:"请同意注册协议",duration:2e3,icon:"none"})},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/register/register.js'});require("packageMember/pages/register/register.js");