var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/components/error/error',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/components/group-detail/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/components/prize-detail/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/components/tabs/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/pages/index/index',{"navigationBarTitleText":"我的拼团","usingComponents":{"user-info":"/pages/common-components/user-info/user-info","nav-bar":"/components/nav-bar/nav-bar","error":"../../components/error/error","group-detail":"../../components/group-detail/index","prize-detail":"../../components/prize-detail/index","tabs":"../../components/tabs/index"},"componentPlaceholder":{"user-info":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode',{"navigationBarTitleText":"PLUS兑换奖励","usingComponents":{"error":"../../components/error/error"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70 || [];
__WXML_GLOBAL__.ops_set.$gwx70=z;
__WXML_GLOBAL__.ops_init.$gwx70=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx70();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/common/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getServerTime=exports.getWXUserInfo=exports.loginv1=exports.ctx=exports.Toast=exports.report=void 0;var t=require("../../../../../common/wqvue/indexv1.2");Object.keys(t).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return t[e]}})});var o=require("../../../../../common/request/request");Object.keys(o).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return o[e]}})});var n=require("../../../../../common/login/loginv1");Object.keys(n).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return n[e]}})});var u=require("./jump");Object.keys(u).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return u[e]}})});var s=require("./report");Object.keys(s).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return s[e]}})});var i=r(require("../../../../../api/Ptag/report_manager_wqvue")),c=r(require("../../../../../common/wxcontext")),f=require("../../../../../common/fe_helper"),a=require("../../../../../common/userinfo_wqvue"),p=e(require("../../../../../common/toast/toast")),l=e(n);exports.report=i.default,exports.Toast=p,exports.ctx=c.default,exports.loginv1=l,exports.getWXUserInfo=a.getWXUserInfo,exports.getServerTime=f.getServerTime;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/common/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/common/jump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r,o){e=t.ctx.JD.url.addUrlParam(e,r),setTimeout(function(){"redirectTo"!==o?window.location.href=e:window.location.replace(e)})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.jumpH5=e,exports.jump=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=o.urls,n=o.params,a=void 0===n?{}:n,u=o.clickPtag,c=o.method,s=void 0===c?"navigateTo":c;if(i&&i.length){var d="",f="";i.forEach(function(e){var t=e.startsWith("/pages");t&&!d&&(d=e),t||f||(f=(0,r.forceHttps)(e))}),new Promise(function(e){if(!u)return e();t.report.addPtag(u),setTimeout(e,200)}).then(function(){if(t.ctx.isXCX)return getCurrentPages().pop().$goto(d||f,a,{method:s});e(f,a,s)}).catch(function(e){return console.error(e)})}};var t=require("./index"),r=require("@base/url");
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/common/jump.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/common/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,o){var i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";r.ctx.JD.report.umpBiz({bizid:e,operation:t,result:o,source:"0",message:i})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportUMP=e,exports.reportPromiseError=function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"1647",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"3";r&&r.stack&&r.stack.indexOf("网络")<0&&e(t,o,1,"promiseError: at pages/activity/super_fission/record/index "+r.stack.replace(/(\r|\n)+/g," "))};var r=require("./index");
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/common/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/common/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_glbmarket",exports.MY_REWARD_MORE_DETAIL="W_jdgwxcx_glbmarket_fission_Click_myRewardMoreDetail",exports.GROUP_HISTORY_GOTO_ACTIVITY="W_jdgwxcx_glbmarket_fission_Click_groupHistoryGotoActivity",exports.GROUP_HISTORY_INVITATION="W_jdgwxcx_glbmarket_fission_Click_groupHistoryInvitation",exports.GROUP_HISTORY_TAB="W_jdgwxcx_glbmarket_fission_Click_groupHistoryTab";
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/common/stream-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/common/zw-report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/JDReport/JDReport")),o=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("./stream-constants")),t=r.default.init(),n=e({},t,{exposure:function(r){console.log("子午线曝光埋点----",r,r.eid),t.exposure(e({pageId:o.PAGEID},r))},pv:function(r){console.log("子午线pv埋点----",r),t.pv(e({pageId:o.PAGEID},r))},click:function(r){console.log("子午线点击埋点----",r,r.eid),t.click(e({pageId:o.PAGEID},r))}});exports.ZwReport=n;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/common/zw-report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCodeList=exports.getGroupList=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},o=require("./common/index"),n=require("@base/cookie"),t=getApp()||{},s=t.systemInfo||{},i="develop"==(getApp({allowDefault:!0}).env||wx.getAccountInfoSync().miniProgram.envVersion)?"https://beta-api.m.jd.com":"https://api.m.jd.com",r={client:"ios"==s.platform?"apple":"android",clientVersion:t.version||"",build:"",uuid:(0,n.get)("wxapp_openid")||"",osVersion:s.system||"",screen:s.screenWidth+"*"+s.screenHeight||"",networkType:t.networkType||"",partner:"",forcebot:"",d_brand:s.brand||"",d_model:s.model||"",lang:s.language||"",wifiBssid:"",scope:""},c=function(o){return{url:""+i+o.path,channel:"http-direct",data:e({},r,{functionId:o.functionId,appid:"hot_channel",loginType:11,body:JSON.stringify(o.params)})}};exports.getGroupList=function e(n){return new Promise(function(t,s){o.request.get(c({path:"/superFission/groupList",functionId:"superFission_groupList",params:n})).then(function(i){var r=i.body;console.log("groupList: ",r),0===r.code&&102===r.subCode?o.loginv1.doLogin().then(function(){t(e(n))}).catch(function(e){wx.showToast({title:"请先登录后再试试~",icon:"none"}),s({code:-1,data:null,message:"请先登录后再试试~"})}):0===r.code&&0===r.subCode?t(r):s(r)}).catch(function(e){console.error(e),s({code:-1,data:null,message:"网络繁忙，请稍候再试"})})})},exports.getCodeList=function e(n){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return new Promise(function(s,i){o.request.post(c({path:"/superFission/showExchangeCode",functionId:"superFission_plusReward",params:n})).then(function(r){var c=r.body;console.log("getCodeList: ",c),0===c.code&&102===c.subCode&&t?o.loginv1.doLogin().then(function(){s(e(n,!1))}).catch(function(e){wx.showToast({title:"请先登录后再试试~",icon:"none"}),i({code:-1,data:null,message:"请先登录后再试试~"})}):0===c.code&&0===c.subCode?s(c):i(c)}).catch(function(e){console.error(e),i({code:-1,data:null,message:"网络繁忙，请稍候再试"})})})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/pages/index/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var e=0,r=Array(t.length);e<t.length;e++)r[e]=t[e];return r}return Array.from(t)}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../store")),r=require("../../common/index"),i=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("../../common/stream-constants")),a=require("../../util"),s={store:e.default,data:{isFirstInit:!0,hasReported:[!1,!1,!1],activeTab:0,myGroupTimer:null,joinGroupTimer:null,activeType:null},created:function(){this.$query.rd&&(this.rd=this.$query.rd.endsWith(".")?this.$query.rd:this.$query.rd+"."),this.setData({activeType:this.$query.activeType}),this.initPage()},onShow:function(){this.isFirstInit||this.refreshPage(),this.isFirstInit=!1},onShareAppMessage:function(t){var e="逛会场分好礼，快来戳链接领取吧！",s="https://img12.360buyimg.com/img/s500x400_jfs/t1/140375/6/17800/87233/5fd1c7f4Efa346f4f/8270eee43bd82e03.jpg",n="/pages/marketing/glb_secondpage/fission_record/pages/index/index";if("button"===t.from){var o=t.target.dataset.item,u=o.shareTitle,c=o.sharePic,d=o.activityId,h=o.groupId,p=o.groupTitle,f=o.activeUrl,g="我开的团"===p?"create":"jion";if(e=u||e,s=c||s,n=f+"&active_id="+d+"&group_id="+h,this.rd){var l="我开的团"===p?this.rd+"23":this.rd+"27";r.report.addPtag(l)}(0,a.zwReportClick)(i.GROUP_HISTORY_INVITATION,{activityid:d,click_pos:g})}else this.rd&&(n+="?rd="+this.rd);return{title:e,path:n,imageUrl:s}},methods:{initPage:function(){var e=this;this.getGroupList({type:1,activeType:this.$query.activeType}).then(function(i){e.speedMark(4);var s=i.data.groupList,n=e.myDataList;n[0]=(0,a.parseMyGroup)(s,"my"),e.myDataList=[].concat(t(n)),e.initCountDown(n[0],0),e.updateStatus(0,"success"),e.getUserInfo(),!e.hasReported[0]&&e.rd&&(r.report.addPtagExposure(e.rd+"21"),e.hasReported[0]=!0),e.$nextTick().then(function(){e.speedMark(5).speedReport()})}).catch(function(t){console.error(t),(0,r.reportPromiseError)(t),e.updateStatus(0,"error",t.retcode)}),this.getOtherData(2),this.getOtherData(3)},getOtherData:function(e){var i=this;this.getGroupList({type:e,activeType:this.$query.activeType}).then(function(r){var s=r.data,n=s.groupList,o=s.rewardInfoList,u=i.myDataList;2==e?(u[1]=(0,a.parseMyGroup)(n,"join"),i.initCountDown(u[1],1)):3==e&&(u[2]=(0,a.parseMyPrize)(o,i.$query.activeType)),i.myDataList=[].concat(t(u)),i.updateStatus(e-1,"success")}).catch(function(t){console.error(t),(0,r.reportPromiseError)(t),i.updateStatus(e-1,"error",t.retcode)})},updateStatus:function(e,r,i){var a=this.pageStatus,s=this.errCode;a[e]=r,this.pageStatus=[].concat(t(a)),s[e]=i,this.errCode=[].concat(t(s))},getUserInfo:function(){var t=this,e="https://img11.360buyimg.com/jdphoto/s120x120_jfs/t21160/90/706848746/2813/d1060df5/5b163ef9N4a3d7aa6.png";(0,r.getWXUserInfo)().then(function(r){t.wxAvatarUrl=r.wxAvatarUrl||e}).catch(function(r){t.wxAvatarUrl=e})},refreshPage:function(){this.pageStatus=["updating","updating","updating"],this.initPage()},goHome:function(){this.$goto("/pages/index/index")},setNavInfo:function(t){var e=t.detail.navHeight;this.setData({navHeight:e})},initCountDown:function(t,e){var r=this;if(t.length){var i=0===e?this.myGroupTimer:this.joinGroupTimer;this.$clearInterval(i);var a=(new Date).getTime()/1e3,s=this.$setInterval(function(){var i=!0;t.forEach(function(t){if(1===t.status){var e=r.parseCountDown(t.timeLeft,a),s=e.countDown,n=e.leftTime;t.countDown=s,n>0?i=!1:(t.disabledBtn=!0,t.timeText="已结束",t.resultText="")}});var n=r.myDataList;n[e]=t,r.setData({myDataList:n}),i&&r.$clearInterval(s)},1e3);0===e?this.myGroupTimer=s:this.joinGroupTimer=s}},parseCountDown:function(t,e){var r=t-=(new Date).getTime()/1e3-e,i=("0"+parseInt(r/60/60)).slice(-2);r-=60*i*60;var a=("0"+parseInt(r/60)).slice(-2);r-=60*a;var s=("0"+parseInt(r)).slice(-2);return{countDown:t>0&&[i,a,s],leftTime:t}},switchTab:function(t){var e=t.detail;if(e!==this.activeTab&&this.rd){var s=["22","26","30"],n=["create","jion","reward"],o=this.rd+s[e];if(r.report.addPtag(o),(0,a.zwReportClick)(i.GROUP_HISTORY_TAB,{tab_name:n[e]}),!this.hasReported[e]){var u=["21","25","29"];r.report.addPtagExposure(this.rd+u[e]),this.hasReported[e]=!0}}this.activeTab=e}}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/pages/index/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("./model"));exports.default=function(){return{state:{navHeight:0,navBarData:{isShowCapsule:!0,title:"我的拼团"},userInfoData:{},wxAvatarUrl:"",tabs:["我开的团","我参与的团","我的奖励"],slotNames:["myGroup","joinGroup","myPrize"],pageStatus:["loading","loading","loading"],myDataList:[[],[],[]],errCode:[],rd:""},actions:{getGroupList:function(e){return new Promise(function(r,a){t.getGroupList(e).then(function(t){r(t)}).catch(function(t){a(t)})})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb_secondpage/fission_record/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function r(e,r){var t=arguments.length>2&&void 0!==arguments[2]&&arguments[2],i=arguments.length>3&&void 0!==arguments[3]&&arguments[3],o=[],a=[],u=[];(o=e.filter(function(e){return e.type===r})).sort(function(e,r){return r.drawTime-e.drawTime});var y=0;if(o.forEach(function(e,r){y+=Number(e.prizeAmount),e.id=e.drawTime+String(r),e.endTime&&e.endTime<(0,n.getServerTime)()?(e.color="grey",u.push(e)):(e.color="normal",a.push(e))}),(a=a.concat(u)).length){var s=[a[0],a[a.length-1]],c=s[0],l=s[1];c.sum=(0,p.fixed)(y,2),c.isFirst=!0,c.sum_end=2===c.type?"元红包":"京豆",c.style_type=m[c.prizeType-1],c.tips=1===r?"100京豆=1元，购买商品可抵现金":"无门槛可叠加，购买商品可直接抵扣";var T=3===l.type||4===l.type?"优惠券":5===l.type||6===l.type?"兑换奖励":l.typeText;l.bottomText=3===r&&t||5===r&&i?" ":5===r&&!i||6===r?"以上plus兑换奖励礼品":"以上"+T+"在“我的-"+T+"”中查询使用 >",l.bottomStyle=l.bottomText.length<2?"blank":""}return a}function t(e){return!e||e<.01||e>9999||String(e).length>6}Object.defineProperty(exports,"__esModule",{value:!0}),exports.zwReportClick=exports.parseMyPrize=exports.parseMyGroup=void 0;var i=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},o=require("@base/datetime"),p=require("@base/number"),n=require("./common/index"),a=require("./common/zw-report"),u="https://img11.360buyimg.com/img/jfs/t24646/187/656554959/19593/fbae43ea/5b76307aN84a8037d.png",y="jd_user",s=["红包","券","京豆","红包","兑换奖励"],m=["red-packet","coupon","bean","red-packet","plus"];exports.parseMyGroup=function(e,r){var i=[],p=[];for(e.forEach(function(e){e.rewardType<=4&&3==e.groupStatus&&t(e.prizeAmount)||e.rewardType<=4&&t(e.masterPrize)||e.rewardType<1||e.rewardType>5||(e.headImage="my"==r?u:e.headImage||u,e.nickName=e.nickName||y,e.groupTitle=("my"==r?"我":e.nickName)+"开的团",e.typeText=s[e.rewardType-1],e.status=e.groupStatus,1!==e.status&&(e.timeText=(0,o.format)(e.groupTime,"yyyy.MM.dd")),1==e.status?e.resultText="继续邀请好友拼团":2==e.status?e.resultText="很遗憾，在指定时间内人数未集齐":3==e.status?e.resultText=e.rewardType<=4?"获得"+e.prizeAmount+(3!==e.rewardType?"元":"")+e.typeText:"获得"+e.prizeName:4==e.status&&(e.resultText="很遗憾，"+e.typeText+"已抢光"),i.push(e))}),i.sort(function(e,r){return e.groupTime-r.groupTime});i.length;){var n=i.pop();n.title=n.activeTitle.replace(/{group[-|_]num}/,n.groupNum).replace(/{master[-|_]prize}/,n.masterPrize).replace(/{group[-|_]num-1}/,n.groupNum-1),p.push(n);for(var a=i.length-1;a>=0;a--)i[a].activityId===n.activityId&&p.push(i.splice(a,1)[0])}return p},exports.parseMyPrize=function(i,p){var n,a=[],u=[],y=void 0,m=void 0,c=void 0,l=void 0;i.forEach(function(e){if(!(e.prizeType<=4&&t(e.prizeAmount))){if([2].includes(e.prizeType))e.type=1==e.groupType?3:4,3==e.type?y=!0:m=!0;else if([5].includes(e.prizeType))e.type=1==e.groupType?5:6,5==e.type?c=!0:l=!0;else if([3].includes(e.prizeType))e.type=1;else{if(![1,4].includes(e.prizeType))return;e.type=2}if(e.couponTime&&"string"==typeof e.couponTime){var r=void 0,i=void 0;e.couponTime.includes(",")?(r=e.couponTime.split(",")[0],i=e.couponTime.split(",")[1]):e.couponTime>0&&(i=e.drawTime+86400*e.couponTime*1e3,r=e.drawTime),i&&(e.validTime=(0,o.format)(1*r,"yyyy.MM.dd")+"~"+(0,o.format)(1*i,"yyyy.MM.dd"),e.endTime=i)}e.typeText=s[e.prizeType-1],e.prizeTitle=5==p?(1==e.groupType?"邀人":"参与助力")+"获得"+e.typeText:(1==e.groupType?"开团":"参团")+"拼"+e.typeText,e.timeText=(0,o.format)(e.drawTime,"yyyy.MM.dd hh:mm:ss"),a.push(e)}});var T=[r(a,1),r(a,2),r(a,3,y&&m).concat(r(a,4)),r(a,5,y&&m,c&&l).concat(r(a,6))].sort(function(e,r){var t=e.length?e[0].drawTime:0;return(r.length?r[0].drawTime:0)-t});return(u=(n=[]).concat.apply(n,e(T))).length&&(u[u.length-1].bottomStyle="last"),u},exports.zwReportClick=function(e,r){console.log("%c zwReportClick: ","color: yellow",e,i({},r)),a.ZwReport.click({eid:e,eparam:i({activityid:""},r)})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb_secondpage/fission_record/util.js'});$gwx70_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_0 || [];
function gz$gwx70_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'my__bargain_nowifi '],[[2,'?:'],[[7],[3,'isFull']],[1,'full-page'],[1,'']]])
Z([[7],[3,'errCode']])
Z([[7],[3,'confirmText']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_0=true;
var x=['./pages/marketing/glb_secondpage/fission_record/components/error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/error/error.wxml'] = [$gwx70_XC_0, './pages/marketing/glb_secondpage/fission_record/components/error/error.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/error/error.wxml'] = $gwx70_XC_0( './pages/marketing/glb_secondpage/fission_record/components/error/error.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/components/error/error";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/components/error/error.js";define("pages/marketing/glb_secondpage/fission_record/components/error/error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../common/index"),t={props:{confirmText:{type:String,default:""},isFull:{type:Boolean,default:!1},errCode:{type:String,default:""},errText:{type:String,default:""}},methods:{onConfirm:function(){this.$emit("confirm")}}};new e.WqComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/components/error/error.js'});require("pages/marketing/glb_secondpage/fission_record/components/error/error.js");$gwx70_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_1 || [];
function gz$gwx70_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'groupList']])
Z([3,'groupId'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'gotoActivePage'])
Z([a,[3,'group__detail '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'title']],[1,''],[1,'split']]])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_1=true;
var x=['./pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_1_1()
var cF=_v()
_(r,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,2,cI,oH,gg)){aL.wxVkey=1
}
var tM=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],cI,oH,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,6,cI,oH,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(oJ,tM)
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,0,hG,e,s,gg,cF,'item','index','groupId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'] = [$gwx70_XC_1, './pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'] = $gwx70_XC_1( './pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/components/group-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js";define("pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/index"),r=function(t){if(t&&t.__esModule)return t;var r={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(r[e]=t[e]);return r.default=t,r}(require("../../common/stream-constants")),e=require("../../util"),i={props:{groupList:Array,type:Number,rd:String,wxAvatarUrl:String},created:function(){},methods:{gotoActivePage:function(i){var o=i.currentTarget.dataset.index,n=0===this.type?this.rd+"24":this.rd+"28",a=0===this.type?"create":"jion",c=this.groupList[o],u=c.activeUrl,s=c.activityId,p=u+"&active_id="+s+"&group_id="+c.groupId+"&ref=my";(0,e.zwReportClick)(r.GROUP_HISTORY_GOTO_ACTIVITY,{activityid:s,click_pos:a}),(0,t.jump)({urls:[p],clickPtag:n})}}};new t.WqComponent(i);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js'});require("pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js");$gwx70_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_2 || [];
function gz$gwx70_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'prizeList']])
Z([3,'id'])
Z([3,'prize__wrap'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'sum']],[[2,'<'],[[6],[[7],[3,'item']],[3,'type']],[1,3]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isFirst']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4]]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isFirst']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,5]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,6]]]])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'color']],[1,'grey']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4]]])
Z([[6],[[7],[3,'item']],[3,'bottomText']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_2=true;
var x=['./pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_2_1()
var oP=_v()
_(r,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_n('view')
_rz(z,oV,'class',2,fS,oR,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,3,fS,oR,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,4,fS,oR,gg)){oX.wxVkey=1
}
var lY=_v()
_(oV,lY)
if(_oz(z,5,fS,oR,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oV,aZ)
if(_oz(z,6,fS,oR,gg)){aZ.wxVkey=1
var e2=_v()
_(aZ,e2)
if(_oz(z,7,fS,oR,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
}
else if(_oz(z,8,fS,oR,gg)){aZ.wxVkey=2
}
else{aZ.wxVkey=3
}
var t1=_v()
_(oV,t1)
if(_oz(z,9,fS,oR,gg)){t1.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,0,xQ,e,s,gg,oP,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.wxml'] = [$gwx70_XC_2, './pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.wxml'] = $gwx70_XC_2( './pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/components/prize-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.js";define("pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/index"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../common/stream-constants")),n=require("../../util"),r={props:{prizeList:Array,rd:String,activeType:String},methods:{gotoSee:function(r){var o=r.currentTarget.dataset.type,p=0;p=4===o?2:5===o||6===o?3:o-1;var a=[{path:"/pages/bean_park/index/index",content_type:"jingdou",rd:"31"},{path:"https://wq.jd.com/pinbind/pintokenredirect?biz=mpmsku&url="+encodeURIComponent("https://my.m.jd.com/redpack/index.html"),content_type:"redPrecket",rd:"32"},{path:"/pages/my_pages/coupon/coupon",content_type:"coupon",rd:"33"},{path:"",content_type:"plus",rd:""}],c=a[p].path,i=this.rd+a[p].rd;c&&(0,n.zwReportClick)(e.MY_REWARD_MORE_DETAIL,{content_type:a[p].content_type}),c&&(0,t.jump)({urls:[c],clickPtag:i})},handleCopy:function(t){var e=(t.currentTarget.dataset||{}).prizekey,n=void 0===e?"":e;wx.setClipboardData({data:n,success:function(t){}})}}};new t.WqComponent(r);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.js'});require("pages/marketing/glb_secondpage/fission_record/components/prize-detail/index.js");$gwx70_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_3 || [];
function gz$gwx70_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switchTab'])
Z([3,'tab__swiper'])
Z([[7],[3,'activeTab']])
Z([[7],[3,'slotNames']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_3=true;
var x=['./pages/marketing/glb_secondpage/fission_record/components/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_3_1()
var o4=_mz(z,'swiper',['bindchange',0,'class',1,'current',1],[],e,s,gg)
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_n('slot')
_rz(z,cAB,'name',5,c8,f7,gg)
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,3,o6,e,s,gg,x5,'item','index','index')
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/tabs/index.wxml'] = [$gwx70_XC_3, './pages/marketing/glb_secondpage/fission_record/components/tabs/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/tabs/index.wxml'] = $gwx70_XC_3( './pages/marketing/glb_secondpage/fission_record/components/tabs/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/components/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/components/tabs/index.js";define("pages/marketing/glb_secondpage/fission_record/components/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new Component({options:{multipleSlots:!0},externalClasses:["tab-external-class","active-external-class"],properties:{titleList:{type:Array,default:["tab0","tab1","tab2"]},slotNames:{type:Array},defaultTab:{type:Number,default:0},tabStyle:{type:String,default:""},titleStyle:{type:String,default:""},rd:{type:String,default:""}},data:{activeTab:0},observers:{defaultTab:function(t){this.setData({activeTab:t})}},methods:{switchTab:function(t){var e=t.target.dataset.index+1||t.detail.current+1;this.setData({activeTab:e-1}),this.triggerEvent("switchTab",this.data.activeTab)}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/components/tabs/index.js'});require("pages/marketing/glb_secondpage/fission_record/components/tabs/index.js");$gwx70_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_4 || [];
function gz$gwx70_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'switchTab'])
Z([[7],[3,'rd']])
Z([[7],[3,'slotNames']])
Z([3,'padding:0 71rpx;'])
Z([[7],[3,'tabs']])
Z([[7],[3,'myDataList']])
Z([3,'index'])
Z([3,'data-list'])
Z([[6],[[7],[3,'slotNames']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'length']])
Z([3,'scroll-list'])
Z([3,'true'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[7],[3,'item']])
Z(z[3])
Z([[7],[3,'index']])
Z([[7],[3,'wxAvatarUrl']])
Z([[7],[3,'activeType']])
Z(z[15])
Z(z[3])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'loading']],[[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'updating']]])
Z([[2,'=='],[[6],[[7],[3,'pageStatus']],[[7],[3,'index']]],[1,'error']])
Z([3,'refreshPage'])
Z([3,'重试'])
Z([[6],[[7],[3,'errCode']],[[7],[3,'index']]])
Z([3,'网络有点慢哦，请点击重试'])
Z([1,true])
Z([3,'goHome'])
Z([3,'去逛逛'])
Z([3,'这里什么也没有哦'])
Z(z[28])
Z([[7],[3,'userInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_4=true;
var x=['./pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_4_1()
var lCB=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,lCB)
var aDB=_mz(z,'tabs',['bind:switchTab',2,'rd',1,'slotNames',2,'tabStyle',3,'titleList',4],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_mz(z,'view',['class',9,'slot',1],[],oHB,bGB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,11,oHB,bGB,gg)){cLB.wxVkey=1
var hMB=_mz(z,'scroll-view',['class',12,'scrollY',1],[],oHB,bGB,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,14,oHB,bGB,gg)){oNB.wxVkey=1
var cOB=_mz(z,'group-detail',['groupList',15,'rd',1,'type',2,'wxAvatarUrl',3],[],oHB,bGB,gg)
_(oNB,cOB)
}
else{oNB.wxVkey=2
var oPB=_mz(z,'prize-detail',['activeType',19,'prizeList',1,'rd',2],[],oHB,bGB,gg)
_(oNB,oPB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
oNB.wxXCkey=3
_(cLB,hMB)
}
else{cLB.wxVkey=2
var lQB=_v()
_(cLB,lQB)
if(_oz(z,22,oHB,bGB,gg)){lQB.wxVkey=1
}
else if(_oz(z,23,oHB,bGB,gg)){lQB.wxVkey=2
var aRB=_mz(z,'error',['bind:confirm',24,'confirmText',1,'errCode',2,'errText',3,'isFull',4],[],oHB,bGB,gg)
_(lQB,aRB)
}
else{lQB.wxVkey=3
var tSB=_mz(z,'error',['bind:confirm',29,'confirmText',1,'errText',2,'isFull',3],[],oHB,bGB,gg)
_(lQB,tSB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
lQB.wxXCkey=3
}
cLB.wxXCkey=1
cLB.wxXCkey=3
cLB.wxXCkey=3
_(xIB,fKB)
return xIB
}
tEB.wxXCkey=4
_2z(z,7,eFB,e,s,gg,tEB,'item','index','index')
_(r,aDB)
var eTB=_n('user-info')
_rz(z,eTB,'userInfoData',33,e,s,gg)
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = [$gwx70_XC_4, './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml'] = $gwx70_XC_4( './pages/marketing/glb_secondpage/fission_record/pages/index/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/pages/index/index.js";define("pages/marketing/glb_secondpage/fission_record/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../common/index").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/pages/index/index.js'});require("pages/marketing/glb_secondpage/fission_record/pages/index/index.js");$gwx70_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_5 || [];
function gz$gwx70_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'dataLoading']],[1,'loaded']])
Z([[2,'>'],[[6],[[7],[3,'prizeInfoList']],[3,'length']],[1,0]])
Z([3,'暂无领取成功的兑换码活动~'])
Z([1,true])
Z([[2,'=='],[[7],[3,'dataLoading']],[1,'loading']])
Z([[2,'=='],[[7],[3,'dataLoading']],[1,'error']])
Z([3,'活动太火爆了，请稍后再试~'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_5=true;
var x=['./pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_5_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
var xWB=_n('view')
var oXB=_v()
_(xWB,oXB)
if(_oz(z,1,e,s,gg)){oXB.wxVkey=1
}
else{oXB.wxVkey=2
var fYB=_mz(z,'error',['errText',2,'isFull',1],[],e,s,gg)
_(oXB,fYB)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
_(oVB,xWB)
}
else if(_oz(z,4,e,s,gg)){oVB.wxVkey=2
}
else if(_oz(z,5,e,s,gg)){oVB.wxVkey=3
var cZB=_mz(z,'error',['errText',6,'isFull',1],[],e,s,gg)
_(oVB,cZB)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
oVB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.wxml'] = [$gwx70_XC_5, './pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.wxml'] = $gwx70_XC_5( './pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.js";define("pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../../bases/page.js"),t=require("@base/datetime"),e=require("../../model.js");new a.JDPage({data:{dataLoading:"loading",prizeInfoList:[],activeId:"",groupId:""},onLoad:function(a){this.initData(a.active_id,a.group_id)},onShow:function(){},onReady:function(){},onHide:function(){},onUnload:function(){},initData:function(a,t){var i=this;this.setData({dataLoading:"loading"});var o={activeId:a,groupId:t};(0,e.getCodeList)(o).then(function(a){console.log("res: ",a),a&&0==a.code&&0==a.subCode?(i.setData({dataLoading:"loaded"}),a.data=i.formatPrizeList(a.data),i.setData({prizeInfoList:a.data||[]})):i.setData({dataLoading:"error"})}).catch(function(a){console.warn(a),i.setData({dataLoading:"error"})})},formatPrizeList:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return a.map(function(a){a.beginTime=(0,t.format)(Number(a.couponTime.split(",")[0]),"yyyy-MM-dd"),a.endTime=(0,t.format)(Number(a.couponTime.split(",")[1]),"yyyy-MM-dd")}),a},handleCopy:function(a){var t=(a.currentTarget.dataset||{}).prizekey,e=void 0===t?"":t;wx.setClipboardData({data:e,success:function(a){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.js'});require("pages/marketing/glb_secondpage/fission_record/pages/mycode/mycode.js");