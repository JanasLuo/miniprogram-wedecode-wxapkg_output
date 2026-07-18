var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-restaurant/goods-share/goods-share.json'] = {"usingComponents":{"share-circle-canvas":"./share-circle-canvas/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-restaurant/goods-share/share-circle-canvas/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-restaurant/restaurant-tabs/restaurant-tabs.json'] = {"disableScroll":true,"usingComponents":{"tab-comment":"./tab-comment/tab-comment","tab-poi":"./tab-poi/tab-poi","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/tab-comment.json'] = {"component":true,"usingComponents":{"score":"../../../components/score/score","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-restaurant/restaurant-tabs/tab-poi/tab-poi.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./sub-restaurant/goods-share/goods-share.wxml"]=["./pages/base-component/alert.wxml","./pages/base-component/confirm.wxml",];__WXML_DEP__["./sub-restaurant/restaurant-tabs/restaurant-tabs.wxml"]=["./pages/base-template.wxml",];__WXML_DEP__["./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml"]=["./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14 || [];
function gz$gwx14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_1
__WXML_GLOBAL__.ops_cached.$gwx14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sg-tab-comment-header'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_1
}
__WXML_GLOBAL__.ops_set.$gwx14=z;
__WXML_GLOBAL__.ops_init.$gwx14=true;
var nv_require=function(){var nnm={"p_./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml']={};
f_['./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml']['tools'] =f_['./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxs'] || nv_require("p_./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxs");
f_['./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml']['tools']();

f_['./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxs'] = nv_require("p_./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_formatNumber = (function (nv_a){if ("number" != typeof nv_a)return("--");;if (9999 >= nv_a)return(nv_a);;var nv_b = (nv_a / 10000).nv_toFixed(1);return(nv_b = 0 == nv_parseFloat(nv_b) % 1 ? nv_parseInt(nv_b,10):nv_b , "".nv_concat(nv_b,"万"))});var nv_formatFloat = (function (nv_a){return("number" == typeof nv_a ? nv_a.nv_toFixed(1):"--")});nv_module.nv_exports = ({nv_formatNumber:nv_formatNumber,nv_formatFloat:nv_formatFloat,});return nv_module.nv_exports;}

var x=['./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml'];d_[x[0]]={}
d_[x[0]]["sg-tab-comment-header"]=function(e,s,r,gg){
var z=gz$gwx14_1()
var b=x[0]+':sg-tab-comment-header'
r.wxVkey=b
gg.f=$gdc(f_["./sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml"],"",1)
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
var z=gz$gwx14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml'] = [$gwx14, './sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml'] = $gwx14( './sub-restaurant/restaurant-tabs/tab-comment/sg-tab-comment-header.wxml' );
	$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareImage'])
Z([[7],[3,'pintData']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./sub-restaurant/goods-share/goods-share.wxml','../../pages/base-component/alert.wxml','../../pages/base-component/confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var xC=_n('view')
var oD=e_[x[0]].j
var fE=_mz(z,'share-circle-canvas',['bind:setShareImage',0,'pintData',1],[],e,s,gg)
_(xC,fE)
_ic(x[1],e_,x[0],e,s,xC,gg);
_ic(x[2],e_,x[0],e,s,xC,gg);
oD.pop()
oD.pop()
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/goods-share/goods-share.wxml'] = [$gwx14_XC_0, './sub-restaurant/goods-share/goods-share.wxml'];else __wxAppCode__['sub-restaurant/goods-share/goods-share.wxml'] = $gwx14_XC_0( './sub-restaurant/goods-share/goods-share.wxml' );
	;__wxRoute = "sub-restaurant/goods-share/goods-share";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/goods-share/goods-share.js";define("sub-restaurant/goods-share/goods-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../adapter/index.js"),s=e(require("../../pages/component_base.js")),o=require("../../api/index.js");require("../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[s.default],properties:{},data:{shareImage:"",pintData:{}},methods:{setShareImage:function(e){this.setData({shareImage:e.detail.src})},saveImageToPhotos:function(e){var t=this;wx.saveImageToPhotosAlbum({filePath:e,success:function(){t.alert({title:"图片保存成功",message:"你可以从手机相册把图片分享到朋友圈",textOK:"我知道了"})},fail:function(e){console.error("error",e)}})},saveImage:function(){var e=this.data.shareImage,t=this;wx.authorize({_mt:{sceneToken:"dj-f233f8ef668dc439"},scope:"scope.writePhotosAlbum",success:function(){t.saveImageToPhotos(e)},fail:function(r){if(r.errMsg&&-1!==r.errMsg.indexOf("auth")){var a=wx.openSetting;a?t.confirm({message:"为了保存图片分享到朋友圈闪购需要您的相册权限",textOK:"去开启",ok:function(){a({success:function(r){r.authSetting["scope.writePhotosAlbum"]&&t.saveImageToPhotos(e)}})},cancel:function(){t.alert({message:"检测到您没打开美团闪购的保存到相册权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开保存到相册权限"})}}):t.alert({message:"检测到您没打开美团闪购的保存到相册权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开保存到相册权限"})}}})},onLoad:function(e){var s=this;return r(t().mark((function r(){var n,i,c,u,m,p,d,h,f,l,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.poiId,i=e.poi_id_str,c=e.spuId,u=e.activityId,m=e.batchId,p=(0,a.getStore)().getState(),d=p.user.user_id,t.prev=2,t.next=5,(0,o.merchanttoolQrcode)({poiId:n,poi_id_str:i,spuId:c,activityId:u,batchId:m,shareUserId:d||0});case 5:h=t.sent,f=h.poiCommonSummaryVO,l=h.productInfoBaseVo,g=h.qrCodeImg,s.setData({pintData:{poiCommonSummaryVO:f,productInfoBaseVo:l,qrCodeImg:g}}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(2),console.error("errerr",t.t0);case 15:case"end":return t.stop()}}),r,null,[[2,12]])})))()}}});
},{isPage:true,isComponent:true,currentFile:'sub-restaurant/goods-share/goods-share.js'});require("sub-restaurant/goods-share/goods-share.js");$gwx14_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
function gz$gwx14_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_1=true;
var x=['./sub-restaurant/goods-share/share-circle-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/goods-share/share-circle-canvas/index.wxml'] = [$gwx14_XC_1, './sub-restaurant/goods-share/share-circle-canvas/index.wxml'];else __wxAppCode__['sub-restaurant/goods-share/share-circle-canvas/index.wxml'] = $gwx14_XC_1( './sub-restaurant/goods-share/share-circle-canvas/index.wxml' );
	;__wxRoute = "sub-restaurant/goods-share/share-circle-canvas/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/goods-share/share-circle-canvas/index.js";define("sub-restaurant/goods-share/share-circle-canvas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),a=e(require("../../../pages/component_base.js")),r=require("../../../constants.js");require("../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[a.default],properties:{pintData:{type:Object,value:{poiCommonSummaryVO:{},productInfoBaseVo:{}},observer:function(e){var t=e.poiCommonSummaryVO,a=e.productInfoBaseVo;t&&a&&this.draw()}}},data:{rpx:1,levleHeight:30,height:788,width:750},ready:function(){var e=this.data.pintData,t=e.poiCommonSummaryVO,a=e.productInfoBaseVo;t&&a&&this.draw()},methods:{CalendarImage:function(e,t,a,r,o,n,i){return n/o>r/a?(o=o/n*r*i,n=r*i,e=e*i+(a*i-o)/2,t*=i):(n=n/o*a*i,o=a*i,t=t*i+(r*i-n)/2,e*=i),{dh:n,dw:o,dx:e,dy:t}},getTagLevel:function(e,t){var a=this,r=this.data.pintData.poiCommonSummaryVO.label_info;if(!r||!r.length)return 0;var o=0,n=1;return r.forEach((function(r){e.setFontSize(t);var i=a.measureText(e,r.info,t);o+i+10+10>518?(o=i+10,n+=1):o=o?o+i+10+10:i+10})),n},draw:function(){var e=this,t=wx.createCanvasContext("shareCanvas",this),a=this.data,r=a.width,o=a.rpx,n=a.levleHeight,i=a.pintData,s=i.poiCommonSummaryVO.name,d=i.productInfoBaseVo,c=i.productInfoBaseVo.name,h=this.getTagLevel(t,20)||1,l=s.length>18?"".concat(s.slice(0,18),"..."):s,u=[],g=[],m=0;c.split("").forEach((function(e){/[^\u4E00-\u9FA5]/.test(e)?m+=.5:m+=1,m<=11?u.push(e):m<=22&&m>11&&g.push(e)})),m>22&&(g="".concat(g.join("").slice(0,g.length-2),"...")),u=u.join(""),this.setData({height:754+n*h}),Promise.all(this.downAllLoadImage()).then((function(a){var i={};a.forEach((function(e){i[e[0]]=e[1]})),console.log("imgmap",i),e.drawImage(t,i.bgHeader.path,{dx:0,dy:0,dw:r*o,dh:496*o}),e.drawFlexBody(t,h,i.bgBody.path),e.drawImage(t,i.bgFooter.path,{dx:0,dy:(493+h*n)*o,dw:r*o,dh:262*o});var s=i.productImage,c=s.path,m=s.width,p=s.height;e.drawImage(t,c,e.CalendarImage(80,150,200,200,m,p,o)),e.drawRect(t,{x:79*o,y:149*o,width:202*o,height:202*o,borderColor:"#EDEDED"}),u&&e.drawText(t,u,{x:310*o,y:154*o,size:32*o,color:"#333333"}),g&&e.drawText(t,g,{x:310*o,y:196*o,size:32*o,color:"#333333"}),e.drawText(t,l,{x:192*o,y:442*o,size:24*o,color:"#333333"}),e.drawText(t,"￥",{x:310*o,y:312*o,size:24*o,color:"#F33434"});var w=d.skus[0];e.drawText(t,w.price,{x:336*o,y:284*o,size:52*o,color:"#F33434"});var f="￥".concat(w.origin_price);if(w.price<w.origin_price){t.setFontSize(52);var x=e.measureText(t,f,52);e.drawText(t,f,{x:(352+x)*o,y:312*o,size:24*o,color:"#999999"}),t.setFontSize(24);var v=e.measureText(t,f,24);e.drawLine(t,352+x,v)}e.drawRect(t,{x:79*o,y:444*o,width:90*o,height:68*o,borderColor:"#EDEDED"});var y=i.poiLogo,I=y.path,b=y.width,T=y.height;e.drawImage(t,I,e.CalendarImage(80,445,88,66,b,T,o)),e.drawActivityTags(t);var C=i.qrCode.path;e.drawImage(t,C,{dx:520*o,dy:(533+h*n)*o,dw:200*o,dh:200*o}),t.draw(!1,(function(){e.turnCanvasToImg()}))}))},measureText:function(e,t,a){var r=wx.canIUse("canvasContext.measureText"),o=0;if(t="".concat(t).replace(/(^\s*)|(\s*$)/g,""),r)o=e.measureText(t).width;else{var n=t.replace(/[^\u4E00-\u9FA5]/g,"").length,i=t.replace(/[\u4E00-\u9FA5]/g,"").length/2;i=i?i+.5:i,o=Math.ceil((n+i)*a)}return o},drawActivityTags:function(e){var t=this,a=this.data,r=a.rpx,o=a.pintData.poiCommonSummaryVO.label_info,n=0,i=480,s=197;o&&o.length&&o.forEach((function(a){if(a.content){e.setFontSize(20);var o=t.measureText(e,a.content,20);n+o+10+12>518?(n=o+12,i+=35,s=197):s=197+(n=n?n+o+10+12:o+12)-o-12,t.drawText(e,a.content,{x:s*r,y:(i+1)*r,size:20*r,color:"#FB4E44"}),t.drawRect(e,{x:(s-6)*r,y:i*r,width:(o+12)*r,height:28*r,borderColor:"#fdc9c6"}),console.log("12",a.content)}})),n=0,i=480,s=197,o&&o.length&&o.forEach((function(a){if(a.content){e.setFontSize(20);var o=t.measureText(e,a.content,20);n+o+10+12>518?(n=o+12,i+=35,s=197):s=197+(n=n?n+o+10+12:o+12)-o-12,t.drawRect(e,{x:(s-6)*r,y:i*r,width:(o+12)*r,height:28*r,borderColor:"#fdc9c6"}),t.drawRectLine(e,{x:(s-6)*r,y:i*r,width:(o+12)*r,height:28*r,borderColor:"#fdc9c6"})}}))},drawLine:function(e,t,a){var r=this.data.rpx;e.beginPath(),e.setStrokeStyle("#999999"),e.setLineWidth(1*r),e.moveTo(t*r,328*r),e.lineTo((t+a)*r,328*r),e.stroke()},drawFlexBody:function(e,t,a){var r=this.data,o=r.rpx,n=r.width,i=r.levleHeight;this.drawImage(e,a,{dx:0,dy:494*o,dw:n*o,dh:(i*t+2)*o}),console.log("height",i*t)},turnCanvasToImg:function(){var e=this,t=this.data,a=t.height,r=t.width,o=t.rpx;wx.canvasToTempFilePath({canvasId:"shareCanvas",fileType:"jpg",x:0,y:0,width:r*o,height:a*o,destWidth:r*o,destHeight:r*o,success:function(t){e.triggerEvent("setShareImage",{src:t.tempFilePath})}},this)},drawRect:function(e,t){var a=t.x,r=t.y,o=t.width,n=t.height,i=t.borderColor;e.setStrokeStyle(i),e.strokeRect(a,r,o,n)},drawRectLine:function(e,t){var a=t.x,r=t.y,o=t.width,n=t.height,i=t.borderColor;e.beginPath(),e.setLineWidth?e.setLineWidth(1):e.lineWidth=1,e.setStrokeStyle(i),e.moveTo(a,r),e.lineTo(a+o,r),e.lineTo(a+o,r+n),e.lineTo(a,r+n),e.lineTo(a,r),e.stroke()},drawText:function(e,t,a){var r=a.size,o=a.color,n=a.x,i=a.y;e.setFillStyle(o),e.setFontSize(r),e.fillText("".concat(t),n,i+r)},drawImage:function(e,t,a){var r=a.dx,o=a.dy,n=a.dw,i=a.dh;e.drawImage(t,r,o,n,i)},handleImgUrl:function(e){return".webp"===(e=(e=e.trim()).replace("http://","https://")).slice(e.length-5)&&(e=e.slice(0,e.length-5)),e},downAllLoadImage:function(){var e=[],t=this.data.pintData,a=t.poiCommonSummaryVO.pic_url,o=t.productInfoBaseVo.pictures,n=t.qrCodeImg,i=o&&o.length?o[0]:r.FOOD_IMG_DEFAULT,s=this.handleImgUrl(a||""),d=this.handleImgUrl(i);return e.push(this.downLoadImage("poiLogo",s,r.SHOP_IMG_DEFAULT)),e.push(this.downLoadImage("productImage",d,r.FOOD_IMG_DEFAULT)),e.push(this.downLoadImage("bgHeader","https://p0.meituan.net/travelcube/8e6bb9412205b54d99098535b8cc07d177886.png","")),e.push(this.downLoadImage("bgBody","https://p1.meituan.net/travelcube/5f8e570b5d67955c92aafb4636ec96cc3823.png","")),e.push(this.downLoadImage("bgFooter","https://p0.meituan.net/travelcube/f005d230d106135c2d5d0339e4765bb519712.png","")),e.push(this.base64src(n)),e},base64src:function(e){var a=wx.getFileSystemManager();return new Promise((function(r,o){var n=/data:image\/(\w+);base64,(.*)/.exec(e)||[],i=t(n,3),s=i[1],d=i[2];s||o(new Error("ERROR_BASE64SRC_PARSE"));var c="".concat(wx.env.USER_DATA_PATH,"/","tmp_base64src",".").concat(s),h=wx.base64ToArrayBuffer(d);a.writeFile({filePath:c,data:h,encoding:"binary",success:function(){r(["qrCode",{path:c}])},fail:function(){o(new Error("ERROR_BASE64SRC_WRITE"))}})}))},downLoadImage:function(e,t,a){return new Promise((function(r,o){wx.getImageInfo({src:t||a,success:function(t){r([e,t])},fail:function(t){a?wx.getImageInfo({src:a,success:function(t){r([e,t])},fail:function(e){o(e)}}):o(t)}})}))}}});
},{isPage:false,isComponent:true,currentFile:'sub-restaurant/goods-share/share-circle-canvas/index.js'});require("sub-restaurant/goods-share/share-circle-canvas/index.js");$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-flex'])
Z([3,'main'])
Z([3,'onClickPanelHeader'])
Z([a,[3,'panel-header '],[[2,'?:'],[[2,'==='],[[7],[3,'activePanel']],[1,0]],[1,'panel-head-active'],[1,'']]])
Z([3,'0'])
Z([[7],[3,'commentsNum']])
Z([3,'main-swiper'])
Z([3,'postCommentsNumber'])
Z([[7],[3,'buz_type']])
Z([3,'tab-comemnt'])
Z([[7],[3,'loadComment']])
Z([[7],[3,'spu_id']])
Z([3,'tab-poi'])
Z([[7],[3,'isGatherPoi']])
Z([[7],[3,'loadPoi']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./sub-restaurant/restaurant-tabs/restaurant-tabs.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=e_[x[0]].j
var oJ=_n('view')
_rz(z,oJ,'class',1,e,s,gg)
var lK=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(oJ,lK)
var tM=_n('view')
_rz(z,tM,'class',6,e,s,gg)
var eN=_mz(z,'tab-comment',['bind:postCommentsNumber',7,'buzType',1,'id',2,'loadComment',3,'spuId',4],[],e,s,gg)
_(tM,eN)
var bO=_mz(z,'tab-poi',['id',12,'isGatherPoi',1,'loadPoi',2],[],e,s,gg)
_(tM,bO)
_(oJ,tM)
_(oH,oJ)
_ic(x[1],e_,x[0],e,s,oH,gg);
cI.pop()
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'] = [$gwx14_XC_2, './sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'] = $gwx14_XC_2( './sub-restaurant/restaurant-tabs/restaurant-tabs.wxml' );
	;__wxRoute = "sub-restaurant/restaurant-tabs/restaurant-tabs";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/restaurant-tabs/restaurant-tabs.js";define("sub-restaurant/restaurant-tabs/restaurant-tabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../pages/base.js"),i=require("../../utils/mix.js"),n=require("../../constants.js"),o=require("../../api/analytics.js"),a=require("../../utils/get-poi-id.js"),s={data:{activePanel:0,loadComment:!1,loadPoi:!1,commentsNum:0,isGatherPoi:!1},onLoad:function(t){var i=t.poi_id,n=void 0===i?"":i,o=t.poi_id_str,a=void 0===o?"":o,s=t.name,r=void 0===s?"美团闪购":s,d=t.panelIndex,l=t.buz_type,h=t.spu_id,f=void 0===h?-999:h;this.buz_type=Number(l);var u=e.getStore().getState().poi,m=u.id,_=u.data,v=u.poi_id_str;this.pageName="restaurant-tabs",this._reloadPoiInfo=null,this.poiID=n||m,this.poiIDStr=a||v||"",this.name=r||_&&_.poi_info&&_.poi_info.name,this.panelIndex=Number(d||0),0!==this.panelIndex&&1!==this.panelIndex&&(this.panelIndex=0),this.onClickPanelHeader(),this.bindEvent(),this.setNavigationBarTitle({title:decodeURIComponent(this.name)}),this.setData({buz_type:l,spu_id:f,isGatherPoi:9!==l&&_&&_.poi_info&&1===_.poi_info.poi_domain_type}),wx.hideShareMenu()},onShow:function(){var e=getApp();o.manual_pv({c_id:"c_waimai_sg_3m05420i"});var t=e.afterLoginAction;(this._reloadPoiInfo||this._reloadCommentInfo)&&(t!==n.ANTI_SPIDER_FORCE_LOGIN&&t!==n.ANTI_SPIDER_PRELOGIN||(e.afterLoginAction="","function"==typeof this._reloadPoiInfo&&this._reloadPoiInfo(),"function"==typeof this._reloadCommentInfo&&this._reloadCommentInfo(),this._reloadPoiInfo=""))},onUnload:function(){this.unbindEvent()},bindEvent:function(){e.eventBus.on("loading",this.loading.bind(this)),e.eventBus.on("confirm",this.confirm.bind(this)),e.eventBus.on("alert",this.alert.bind(this)),e.eventBus.on("showPhoneCall",this.showPhoneCall.bind(this)),e.eventBus.on("reloadPoiInfo",this.reloadPoiInfo.bind(this)),e.eventBus.on("reloadCommentInfo",this.reloadCommentInfo.bind(this))},unbindEvent:function(){e.eventBus.off("loading"),e.eventBus.off("alert"),e.eventBus.off("confirm"),e.eventBus.off("showPhoneCall"),e.eventBus.off("reloadPoiInfo",this.reloadPoiInfo),e.eventBus.off("reloadCommentInfo",this.reloadCommentInfo)},reloadPoiInfo:function(e){this._reloadPoiInfo=e},reloadCommentInfo:function(e){this._reloadCommentInfo=e},setactivePanel:function(e){this.setData({activePanel:e})},onClickPanelHeader:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.currentTarget,i=e.currentTarget,n=void 0===i?{}:i,s=n.dataset,r=void 0===s?{}:s,d=r.index;t||(d=this.panelIndex);var l=parseInt(d,10)||0,h="";this.setData({activePanel:l}),0===l?(h="b_rc2gsd4m",this.setData({loadComment:!this.data.loadComment})):1===l&&(h="b_nmrwkyaa",this.setData({loadPoi:!this.data.loadPoi})),t&&o.event({event_type:"click",val_bid:h,val_lab:{poi_id:a(this.poiID,this.poiIDStr)}})},postCommentsNumber:function(e){var t=e.detail.commentsNum;!isNaN(t)&&t>0&&this.setData({commentsNum:t})},_goBack:function(){var t=!1;try{var i=getCurrentPages();if(i.length>1)for(var n=i.length-2;n>-1;--n){var o=i[i.length-1];if(t="index"===o.pageName||-1!==o.__route__.indexOf("pages/index"))break}}catch(e){}t?wx.navigateBack():e.wxAPI.switchTab({url:"/pages/index/index"})}};e.InitPage(i(t(s)),null);
},{isPage:true,isComponent:true,currentFile:'sub-restaurant/restaurant-tabs/restaurant-tabs.js'});require("sub-restaurant/restaurant-tabs/restaurant-tabs.js");$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-comment'])
Z([[2,'&&'],[[7],[3,'loadingLogo']],[[2,'==='],[[7],[3,'commentInfo']],[1,null]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']],[1,0]]])
Z([3,'1'])
Z([3,'onScrollBottom'])
Z([3,'page-scroll-comment'])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]],[[7],[3,'showSgHeader']]])
Z([[9],[[8],'sg_comment_score',[[7],[3,'sg_comment_score']]],[[8],'commentInfo',[[7],[3,'commentInfo']]]])
Z([3,'sg-tab-comment-header'])
Z([[2,'>'],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]])
Z([3,'comment-star-big'])
Z([[6],[[7],[3,'commentInfo']],[3,'comment_score']])
Z(z[3])
Z([3,'comment-info-wrap'])
Z([[6],[[7],[3,'commentInfo']],[3,'comments']])
Z([[6],[[7],[3,'item']],[3,'wm_comment_id']])
Z([3,'right-info-wrap'])
Z([3,'comment-info-sub'])
Z([3,'comment-score'])
Z([[6],[[7],[3,'item']],[3,'order_comment_score']])
Z([[2,'!=='],[[7],[3,'buzType']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'comment_source_tip']],[1,'']])
Z([3,'item.comment_pics_thumbnail.length \x3e 0'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'praise_food_list']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'comment_labels']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'buzType']],[1,9]],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']]],[[2,'<'],[[2,'+'],[[7],[3,'poiCommentOffset']],[1,20]],[[6],[[7],[3,'commentInfo']],[3,'filter_type_num']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buzType']],[1,9]],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']]],[[7],[3,'hasMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml','./sg-tab-comment-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var xQ=e_[x[0]].i
_ai(xQ,x[1],e_,x[0],1,1)
var oR=_n('view')
_rz(z,oR,'id',0,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,1,e,s,gg)){fS.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){fS.wxVkey=2
}
else{fS.wxVkey=3
var cT=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,8,e,s,gg)){hU.wxVkey=1
var cW=_v()
_(hU,cW)
var oX=_oz(z,10,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],1,589)
}
else if(_oz(z,11,e,s,gg)){hU.wxVkey=2
var t1=_mz(z,'score',['myClass',12,'score',1],[],e,s,gg)
_(hU,t1)
}
else{hU.wxVkey=3
}
var e2=_n('view')
_rz(z,e2,'class',15,e,s,gg)
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('view')
_rz(z,o0,'class',18,f7,o6,gg)
var aDB=_n('view')
_rz(z,aDB,'class',19,f7,o6,gg)
var bGB=_mz(z,'score',['myClass',20,'score',1],[],f7,o6,gg)
_(aDB,bGB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,f7,o6,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,23,f7,o6,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(o0,aDB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,24,f7,o6,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,25,f7,o6,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,26,f7,o6,gg)){lCB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,16,x5,e,s,gg,o4,'item','index','{{item.wm_comment_id}}')
var b3=_v()
_(e2,b3)
if(_oz(z,27,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(cT,e2)
var oV=_v()
_(cT,oV)
if(_oz(z,28,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
_(r,oR)
xQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'] = [$gwx14_XC_3, './sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'] = $gwx14_XC_3( './sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml' );
	;__wxRoute = "sub-restaurant/restaurant-tabs/tab-comment/tab-comment";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js";define("sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../utils/get-poi-id.js"),a=require("../../../adapter/index.js"),i=require("../../../utils/param.js"),r=require("../../../api/index.js"),s=require("../../../utils/image-scale.js"),m=require("../../../api/analytics.js"),c=require("../../../constants.js"),_={properties:{loadComment:{type:Boolean,value:!1,observer:function(){this.loadCommentInfo(!0,!0)}},buzType:{type:Number},spuId:{type:Number,value:-999}},data:{topNum:0,commentInfo:null,poiCommentOffset:0,label_index:0,currentCategorieType:0,label_id:0,loadingLogo:!0,hasMore:!0,sg_comment_score:[]},loading:!1,created:function(){this.poiID=0,this.poi_id_str=""},detached:function(){},methods:{loadCommentInfo:function(_){var u=arguments,p=this;return o(e().mark((function o(){var l,d,g,f,h,b,v,y,C,I,D,k,x,w,T,O,j,q,L,B,N,M,S,z,A,E,G,P,Q,R,F,H,Y,J,K,U,V,W,X,Z,$,ee,te,oe;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(l=u.length>1&&void 0!==u[1]&&u[1],!p.loading){e.next=3;break}return e.abrupt("return");case 3:if(p.loading=!0,_&&p.setData({poiCommentOffset:0,topNum:0,hasMore:!0}),d=getCurrentPages()||[],g=d[d.length-1]||{},f=g.buz_type,h=9===f,null===p.data.poiCommentTotal||p.data.poiCommentOffset!==p.data.poiCommentTotal||h){e.next=11;break}return p.loading=!1,e.abrupt("return");case 11:if(!h||p.data.hasMore){e.next=13;break}return e.abrupt("return");case 13:return b=a.getStore().getState(),v=b.poi,y=v.id,C=v.poi_id_str,I=d[d.length-1]||{},D=I.options,k=D.poi_id,x=D.poi_id_str,p.poiID=y||k,p.poi_id_str=C||x,a.eventBus.fire("loading",!0),p.setData({loadingLogo:!0}),e.prev=19,w=h?r.drugPoiCommentInfo:r.poiCommentInfo,e.next=23,w({wmpoiid:p.poiID,poi_id_str:p.poi_id_str,comment_score_type:p.data.currentCategorieType,label_id:p.data.label_id,page_size:20,page_offset:p.data.poiCommentOffset});case 23:if(e.t0=e.sent,e.t0){e.next=26;break}e.t0={};case 26:for(T=e.t0,O=[],(j=Array.isArray(T.tag_scores)&&T.tag_scores.length>0&&T.tag_scores.every((function(e){return e.score>0})))&&(O=t(T.tag_scores)),p.setData({sg_comment_score:[].concat(t(O),[{tips:"配送评分",score:T.delivery_score}]),showSgHeader:!h&&j,showSgDefault:!h&&Array.isArray(T.tag_scores)&&!j}),T.comment_categories=T.comment_categories||[],q=T.comment_categories.length-1;q>-1;--q)L=T.comment_categories[q],T.comment_categories[q]={type:"",content:""},B=T.comment_score_type_infos[q].comment_score_type,N=T.comment_score_type_infos[q].total_count,M=L.replace(/\d+/g,(function(e){return"  ".concat(e)})),T.comment_categories[q].type=B,T.comment_categories[q].num=N,T.comment_categories[q].content=M,l&&(S=M.replace(/\([^\)]*\)/g,"").replace(/\+*/g,""),m.event({event_type:"view",val_bid:"b_ka54htyv",val_lab:{index:q,poi_id:n(p.poiID,p.poi_id_str),custom:{tag_type:B,tag_name:S,num:N}}}));for(z=function(e){var t=e.url;return s(t,350,350,80)},A=function(e){var t=e.url;return s(t,750,0,80)},E=(T.comments&&T.comments.length||0)-1;E>-1;--E)if((G=T.comments[E]).comment_pics_preview=G.comment_pics.map(A),G.comment_pics_thumbnail=G.comment_pics.map(z),G.comment_pics=null,P=new Date(1e3*G.comment_time),Q=P.getMonth()+1>=10?P.getMonth()+1:"0".concat(P.getMonth()+1),R=P.getDate()>=10?P.getDate():"0".concat(P.getDate()),G.comment_time="".concat(P.getFullYear(),".").concat(Q,".").concat(R),G.praise_food_list){for(F=[],H=[],Y=0;Y<G.praise_food_list.length;Y++)G.praise_food_list[Y].schema_uri&&(J=i.getQueryString(G.praise_food_list[Y].schema_uri,"spuid"),K=i.getQueryString(G.praise_food_list[Y].schema_uri,"sku_id"),F.push(J),H.push(K));G.spuidList=F,G.skuidList=H}T.comments&&T.comments.length>0&&(U=T.comment_categories[p.data.label_index],V=U.type,W=U.num,X=U.content,T.comments.forEach((function(e,t){m.event({event_type:"view",val_bid:"b_xjssk32u",val_lab:{index:t,poi_id:n(p.poiID,p.poi_id_str),custom:{tag_type:V,tag_name:X,num:W,spu_id:e.spuidList.join(","),sku_id:e.skuidList.join(","),comment_id:e.wm_comment_id||""}}})}))),p.setData({poiCommentTotal:T.filter_type_num,hasMore:T.has_more}),(Z=p.data.poiCommentOffset+20)<T.filter_type_num?p.setData({poiCommentOffset:Z}):p.setData({poiCommentOffset:T.filter_type_num}),_?(p.setData({commentInfo:T}),p.triggerEvent("postCommentsNumber",{commentsNum:T.comment_num})):($=p.data.commentInfo,ee=$.comments.concat(T.comments),$.comments=ee,p.setData({commentInfo:$})),p.setData({loadingLogo:!1}),e.next=50;break;case 44:e.prev=44,e.t1=e.catch(19),te=e.t1.code,oe=e.t1.message,p.setData({loadingLogo:!1}),te===c.CODE_GOTO_LOGIN||te===c.CODE_PRELOGIN?(a.eventBus.fire("reloadCommentInfo",(function(){a.eventBus.fire("confirm",{show:!1}),p.loadCommentInfo(_)})),a.eventBus.fire("confirm",{message:oe,textOk:"确定",textCancel:"去选购商品",ok:p.loadCommentInfo.bind(p,_),cancel:function(){wx.navigateBack({delta:1})}})):a.eventBus.fire("alert",{message:oe});case 50:p.loading=!1,a.eventBus.fire("loading",!1);case 52:case"end":return e.stop()}}),o,null,[[19,44]])})))()},onClickCommentTag:function(e){var t=e.currentTarget.dataset,o=t.index,a=t.type,i=t.num,r=t.content;this.setData({currentCategorieType:a,label_id:0,label_index:o}),this.loadCommentInfo(!0);var s=r?r.replace(/\([^\)]*\)/g,"").replace(/\+*/g,""):"",c=this.properties,_=c.buzType,u=c.spuId,p=9===_?"b_waimai_wcbdkjg8_mc":"b_k3siwzgp",l=9===_?{poi_id:n(this.poiID,this.poi_id_str),spuId:u,tag_name:s}:{index:o,poi_id:n(this.poiID,this.poi_id_str),custom:{tag_type:a,tag_name:s,num:i}};m.event({event_type:"click",val_bid:p,val_lab:l})},onClickLabelCommentTag:function(e){var t=e.currentTarget.dataset.labelid;this.setData({label_id:t,currentCategorieType:0}),this.loadCommentInfo(!0)},onScrollBottom:function(){this.loadCommentInfo()},onClickPhotos:function(e){var t=e.currentTarget.dataset,o=t.picarry,n=t.picnow;wx.previewImage({_mt:{sceneToken:"dj-d60ca6e14634d1fd"},showmenu:!1,current:o[n],urls:o})}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(_);
},{isPage:false,isComponent:true,currentFile:'sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js'});require("sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js");$gwx14_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_4 || [];
function gz$gwx14_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'poiInfo']])
Z([3,'scroll-info'])
Z([3,'true'])
Z([3,'poi-info-row'])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'phone_list']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'phone_list']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_qualify_info']],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_qualify_info']],[3,'show']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'isGatherPoi']]],[[2,'&&'],[[7],[3,'isGatherPoi']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'poiInfo']],[3,'delivery_type']],[1,1]],[[6],[[7],[3,'poiInfo']],[3,'app_delivery_tip']]]]])
Z([3,'shipping-service'])
Z([[2,'==='],[[6],[[7],[3,'poiInfo']],[3,'delivery_type']],[1,1]])
Z(z[8])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_service']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_service']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'discounts2']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'discounts2']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'poiInfo']],[3,'discounts2']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'id']],[[2,'-'],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_4=true;
var x=['./sub-restaurant/restaurant-tabs/tab-poi/tab-poi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_4_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'scroll-view',['class',1,'scrollY',1],[],e,s,gg)
var cLB=_n('view')
_rz(z,cLB,'class',3,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,4,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,5,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,6,e,s,gg)){fKB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',7,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,8,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,9,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(fKB,cOB)
}
var aRB=_n('view')
_rz(z,aRB,'class',10,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,12,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
if(_oz(z,15,oXB,xWB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return fYB
}
bUB.wxXCkey=2
_2z(z,13,oVB,e,s,gg,bUB,'item','index','{{item.type}}')
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(oJB,aRB)
fKB.wxXCkey=1
_(xIB,oJB)
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/tab-poi/tab-poi.wxml'] = [$gwx14_XC_4, './sub-restaurant/restaurant-tabs/tab-poi/tab-poi.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/tab-poi/tab-poi.wxml'] = $gwx14_XC_4( './sub-restaurant/restaurant-tabs/tab-poi/tab-poi.wxml' );
	;__wxRoute = "sub-restaurant/restaurant-tabs/tab-poi/tab-poi";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/restaurant-tabs/tab-poi/tab-poi.js";define("sub-restaurant/restaurant-tabs/tab-poi/tab-poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../api/current-limiting-utils.js"),o=require("../../../adapter/index.js"),n=require("../../../api/index.js"),a=require("../../../api/analytics.js"),r=require("../../../utils/image-scale.js"),s=require("../../../constants.js"),l=require("../../../utils/get-poi-id.js"),p={properties:{loadPoi:{type:Boolean,value:!1,observer:function(){this.loadPoiInfo()}},isGatherPoi:{type:Boolean,value:!1}},data:{poiInfo:null},created:function(){this.setData({qualificationUrl:"".concat(s.URL_PREFIX,"/sub-inner/qualification/qualification")}),this.createHook()},methods:{createHook:function(){var e=o.getStore().getState().poi,i=e.id,t=e.poi_id_str,a=getCurrentPages()||[],r=(a[a.length-1]||{}).options,s=r.poi_id,l=r.poi_id_str;this.poiInfo=n.poiInfo,this.poi_id=i||s,this.poi_id_str=t||l},loadPoiInfo:function(){var n=this;return i(e().mark((function i(){var p,_,c,d,u,v,f,h,b,g,w;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.data.poiInfo){e.next=2;break}return e.abrupt("return");case 2:return p=o.getStore().getState(),_=p.poi,c=_.id,d=_.poi_id_str,n.poi_id=c||n.poi_id,n.poi_id_str=d||n.poi_id_str,n.setData({poiId:c}),o.eventBus.fire("loading",!0),e.prev=7,e.next=10,n.poiInfo({wmpoiid:n.poi_id,poi_id_str:n.poi_id_str});case 10:for(u=e.sent,v=u.discounts2,f=v.length-1;f>-1;--f)(h=v[f]).icon_url=r(h.icon_url,0,0,"o");n.setData({poiInfo:u}),u.address&&a.event({event_type:"view",val_bid:"b_ltia0e79",val_lab:{poi_id:l(c,d)}}),u.phone_list&&u.phone_list.length>0&&a.event({event_type:"view",val_bid:"b_wxfxtnd1",val_lab:{poi_id:l(c,d)}}),u.poi_qualify_info&&u.poi_qualify_info.show&&a.event({event_type:"view",val_bid:"b_zvxsl94e",val_lab:{poi_id:l(c,d)}}),e.next=24;break;case 19:e.prev=19,e.t0=e.catch(7),b=e.t0.code,g=e.t0.message,b===s.CODE_GOTO_LOGIN||b===s.CODE_PRELOGIN?(w=function(){o.eventBus.fire("confirm",{show:!1}),n.loadPoiInfo()},o.eventBus.fire("reloadPoiInfo",w),o.eventBus.fire("confirm",{message:g,textOk:"确定",textCancel:"去选购商品",ok:n.loadPoiInfo.bind(n),cancel:function(){wx.navigateBack({delta:1})}})):o.eventBus.fire("alert",{message:t(Number(b),g)});case 24:o.eventBus.fire("loading",!1);case 25:case"end":return e.stop()}}),i,null,[[7,19]])})))()},onClickCall:function(){var e=this.data.poiInfo.phone_list,i=e.map((function(e){return"商家电话：".concat(e)}));o.eventBus.fire("showPhoneCall",{phones:e,texts:i,callback:this.eventActionSheetClickPhone}),a.event({event_type:"click",val_bid:"b_npeuiu8q",val_lab:{poi_id:l(this.poi_id,this.poi_id_str)}}),this.eventActionSheet()},onNavigatorToQualify:function(e){var i=e.currentTarget.dataset||{},t=i.info,n=void 0===t?{is_drug_poi:0}:t,r=i.poiIdStr;if(1===Number(n.is_drug_poi)){n.non_login?o.wxAPI.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&redirectUrl=".concat(encodeURIComponent(n.url)),notNeedAdapter:!1}):o.wxAPI.navigateTo({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(n.url)),notNeedAdapter:!1})}else o.wxAPI.navigateTo({url:"".concat(this.data.qualificationUrl,"?poi_id=").concat(this.poi_id,"&poi_id_str=").concat(r||"")});a.event({event_type:"click",val_bid:"b_u40h6937",val_lab:{poi_id:l(this.poi_id,this.poi_id_str)}})},eventActionSheet:function(){var e=o.getStore().getState().poi,i=e.id,t=e.poi_id_str;a.event({event_type:"view",val_bid:"b_tfvrwejh",val_lab:{poi_id:l(i,t)}})},eventActionSheetClickPhone:function(){var e=o.getStore().getState().poi,i=e.id,t=e.poi_id_str;a.event({event_type:"click",val_bid:"b_y3st3bls",val_lab:{poi_id:l(i,t)}})}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(p);
},{isPage:false,isComponent:true,currentFile:'sub-restaurant/restaurant-tabs/tab-poi/tab-poi.js'});require("sub-restaurant/restaurant-tabs/tab-poi/tab-poi.js");