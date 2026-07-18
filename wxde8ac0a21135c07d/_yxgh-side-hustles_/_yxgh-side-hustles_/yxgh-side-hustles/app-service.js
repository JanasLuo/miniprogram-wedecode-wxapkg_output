var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/custom-selector/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/list-filters/area-selector/index',{"component":true,"usingComponents":{"bdea":"../../custom-selector/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/list-filters/category-selector/index',{"component":true,"usingComponents":{"bdea":"../../custom-selector/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/offline/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/sku-card/index',{"component":true,"usingComponents":{"fdaf":"../../adaptor/components/share-sku-btn/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/index',{"component":true,"usingComponents":{"dcdj":"./components/supply-card-single/index","ffaf":"./components/supply-card-aggregated/index","bbea":"../sku-card/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/index',{"backgroundTextStyle":"light","navigationBarTextStyle":"white","enablePullDownRefresh":true,"navigationBarTitleText":"副业赚钱","backgroundColor":"#e60655","navigationStyle":"custom","usingComponents":{"dggb":"./components/offline/index","deij":"./components/supply-card-list/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/skuList',{"usingComponents":{"dggb":"./components/offline/index","dadh":"./skuList/components/sku-card-list/index","icfh":"./components/list-filters/area-selector/index","eegd":"./components/list-filters/category-selector/index"},"navigationBarTitleText":"","onReachBottomDistance":5});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index',{"component":true,"usingComponents":{"bbea":"../../../components/sku-card/index"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103 || [];
__WXML_GLOBAL__.ops_set.$gwx103=z;
__WXML_GLOBAL__.ops_init.$gwx103=true;
var nv_require=function(){var nnm={"p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs":np_0,"p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs":np_1,"p_./yxgh-side-hustles/utils/wxs/logger.wxs":np_2,"p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs":np_3,"p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['util']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['util']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['util']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['formatPrice'] =f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs'] || nv_require("p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['formatPrice']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs'] = nv_require("p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_e = nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs")();var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs")();function nv_s(nv_s){if (nv_s <= 0)return("");;var nv_t = nv_r.nv_subZeroAndDot(nv_e(nv_s)).nv_split(".")[(1)];if (nv_t && nv_t > 0){return("." + nv_t)} else {return("")}};function nv_t(nv_s){if (nv_s <= 0)return(0);;return(nv_r.nv_subZeroAndDot(nv_e(nv_s)).nv_split(".")[(0)])};nv_module.nv_exports = ({"nv_skuPriceFen":nv_s,"nv_skuPriceYuan":nv_t,});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_e = nv_require("p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs")();var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs")();nv_module.nv_exports = nv_exports = function nv_s(nv_t,nv_o){if (nv_o === void(0)){nv_o = 2};return("number" != typeof nv_t ? (nv_r.nv_error("❌ fen2Yuan只接受传入number类型参数！") , nv_t):nv_e(nv_t / 100,nv_o))};return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/logger.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = nv_exports = ({"nv_error":nv_console.nv_error || nv_console.nv_log,"nv_warn":nv_console.nv_warn || nv_console.nv_log,"nv_info":nv_console.nv_info || nv_console.nv_log,"nv_log":nv_console.nv_log,});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_subZeroAndDot":function nv_o(nv_t){return(nv_parseFloat(nv_t).nv_toString())},});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs")();nv_module.nv_exports = nv_exports = function nv_e(nv_t,nv_n){if (nv_n === void(0)){nv_n = 0};return((function (nv_e){if ("number" != typeof nv_e || "number" != typeof nv_n)return(nv_r.nv_error("❌ 参数必须传入number类型！") , "");;var nv_e = nv_e.nv_toString();var nv_t = nv_e.nv_indexOf(".");var nv_o = "";if (nv_t < 0){for(var nv_s = 0;nv_s < nv_n;nv_s++)nv_o += "0";return(nv_e + "." + nv_o)};var nv_i = nv_e.nv_length - 1 - nv_t;if (nv_i <= nv_n){for(nv_s = 0;nv_s < nv_n - nv_i;nv_s++)nv_o += "0";return(nv_e + nv_o)};var nv_u = nv_e.nv_split("");var nv_f = nv_t + nv_n;if (4 < nv_u[((nt_0=(nv_f + 1),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])for(nv_f === nv_t && --nv_f , nv_u[((nt_1=(nv_f),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = nv_parseInt(nv_u[((nt_2=(nv_f),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]) + 1;0 < nv_f && 10 === nv_u[((nt_3=(nv_f),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))];)nv_u[((nt_4=(nv_f),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] = 0 , --nv_f === nv_t && --nv_f , nv_u[((nt_5=(nv_f),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_parseInt(nv_u[((nt_6=(nv_f),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]) + 1;;return(0 === nv_n && nv_n-- , nv_u.nv_slice(0,nv_t + nv_n + 1).nv_join(""))}(nv_t)))};return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx103();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/npm/dayjs/dayjs.min.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,n=require("../../../@babel/runtime/helpers/typeof");t=exports,e=function(){var t=6e4,e=36e5,r="millisecond",i="second",s="minute",u="hour",a="day",o="week",f="month",h="quarter",c="year",d="date",l="Invalid Date",$=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,y=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,m={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return"["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},M=function(t,e,n){var r=String(t);return!r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},v={s:M,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),i=n%60;return(e<=0?"+":"-")+M(r,2,"0")+":"+M(i,2,"0")},m:function t(e,n){if(e.date()<n.date())return-t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),i=e.clone().add(r,f),s=n-i<0,u=e.clone().add(r+(s?-1:1),f);return+(-(r+(n-i)/(s?i-u:u-i))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return{M:f,y:c,w:o,d:a,D:d,h:u,m:s,s:i,ms:r,Q:h}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},g="en",p={};p[g]=m;var D=function(t){return t instanceof _},S=function t(e,n,r){var i;if(!e)return g;if("string"==typeof e){var s=e.toLowerCase();p[s]&&(i=s),n&&(p[s]=n,i=s);var u=e.split("-");if(!i&&u.length>1)return t(u[0])}else{var a=e.name;p[a]=e,i=a}return!r&&i&&(g=i),i||!r&&g},w=function(t,e){if(D(t))return t.clone();var r="object"==n(e)?e:{};return r.date=t,r.args=arguments,new _(r)},O=v;O.l=S,O.i=D,O.w=function(t,e){return w(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var _=function(){function n(t){this.$L=S(t.locale,null,!0),this.parse(t)}var m=n.prototype;return m.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(O.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match($);if(r){var i=r[2]-1||0,s=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)}}return new Date(e)}(t),this.$x=t.x||{},this.init()},m.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds()},m.$utils=function(){return O},m.isValid=function(){return!(this.$d.toString()===l)},m.isSame=function(t,e){var n=w(t);return this.startOf(e)<=n&&n<=this.endOf(e)},m.isAfter=function(t,e){return w(t)<this.startOf(e)},m.isBefore=function(t,e){return this.endOf(e)<w(t)},m.$g=function(t,e,n){return O.u(t)?this[e]:this.set(n,t)},m.unix=function(){return Math.floor(this.valueOf()/1e3)},m.valueOf=function(){return this.$d.getTime()},m.startOf=function(t,e){var n=this,r=!!O.u(e)||e,h=O.p(t),l=function(t,e){var i=O.w(n.$u?Date.UTC(n.$y,e,t):new Date(n.$y,e,t),n);return r?i:i.endOf(a)},$=function(t,e){return O.w(n.toDate()[t].apply(n.toDate("s"),(r?[0,0,0,0]:[23,59,59,999]).slice(e)),n)},y=this.$W,m=this.$M,M=this.$D,v="set"+(this.$u?"UTC":"");switch(h){case c:return r?l(1,0):l(31,11);case f:return r?l(1,m):l(0,m+1);case o:var g=this.$locale().weekStart||0,p=(y<g?y+7:y)-g;return l(r?M-p:M+(6-p),m);case a:case d:return $(v+"Hours",0);case u:return $(v+"Minutes",1);case s:return $(v+"Seconds",2);case i:return $(v+"Milliseconds",3);default:return this.clone()}},m.endOf=function(t){return this.startOf(t,!1)},m.$set=function(t,e){var n,o=O.p(t),h="set"+(this.$u?"UTC":""),l=(n={},n[a]=h+"Date",n[d]=h+"Date",n[f]=h+"Month",n[c]=h+"FullYear",n[u]=h+"Hours",n[s]=h+"Minutes",n[i]=h+"Seconds",n[r]=h+"Milliseconds",n)[o],$=o===a?this.$D+(e-this.$W):e;if(o===f||o===c){var y=this.clone().set(d,1);y.$d[l]($),y.init(),this.$d=y.set(d,Math.min(this.$D,y.daysInMonth())).$d}else l&&this.$d[l]($);return this.init(),this},m.set=function(t,e){return this.clone().$set(t,e)},m.get=function(t){return this[O.p(t)]()},m.add=function(n,r){var h,d=this;n=Number(n);var l=O.p(r),$=function(t){var e=w(d);return O.w(e.date(e.date()+Math.round(t*n)),d)};if(l===f)return this.set(f,this.$M+n);if(l===c)return this.set(c,this.$y+n);if(l===a)return $(1);if(l===o)return $(7);var y=(h={},h[s]=t,h[u]=e,h[i]=1e3,h)[l]||1,m=this.$d.getTime()+n*y;return O.w(m,this)},m.subtract=function(t,e){return this.add(-1*t,e)},m.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||l;var r=t||"YYYY-MM-DDTHH:mm:ssZ",i=O.z(this),s=this.$H,u=this.$m,a=this.$M,o=n.weekdays,f=n.months,h=function(t,n,i,s){return t&&(t[n]||t(e,r))||i[n].slice(0,s)},c=function(t){return O.s(s%12||12,t,"0")},d=n.meridiem||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r},$={YY:String(this.$y).slice(-2),YYYY:this.$y,M:a+1,MM:O.s(a+1,2,"0"),MMM:h(n.monthsShort,a,f,3),MMMM:h(f,a),D:this.$D,DD:O.s(this.$D,2,"0"),d:String(this.$W),dd:h(n.weekdaysMin,this.$W,o,2),ddd:h(n.weekdaysShort,this.$W,o,3),dddd:o[this.$W],H:String(s),HH:O.s(s,2,"0"),h:c(1),hh:c(2),a:d(s,u,!0),A:d(s,u,!1),m:String(u),mm:O.s(u,2,"0"),s:String(this.$s),ss:O.s(this.$s,2,"0"),SSS:O.s(this.$ms,3,"0"),Z:i};return r.replace(y,(function(t,e){return e||$[t]||i.replace(":","")}))},m.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},m.diff=function(n,r,d){var l,$=O.p(r),y=w(n),m=(y.utcOffset()-this.utcOffset())*t,M=this-y,v=O.m(this,y);return v=(l={},l[c]=v/12,l[f]=v,l[h]=v/3,l[o]=(M-m)/6048e5,l[a]=(M-m)/864e5,l[u]=M/e,l[s]=M/t,l[i]=M/1e3,l)[$]||M,d?v:O.a(v)},m.daysInMonth=function(){return this.endOf(f).$D},m.$locale=function(){return p[this.$L]},m.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=S(t,e,!0);return r&&(n.$L=r),n},m.clone=function(){return O.w(this.$d,this)},m.toDate=function(){return new Date(this.valueOf())},m.toJSON=function(){return this.isValid()?this.toISOString():null},m.toISOString=function(){return this.$d.toISOString()},m.toString=function(){return this.$d.toUTCString()},n}(),b=_.prototype;return w.prototype=b,[["$ms",r],["$s",i],["$m",s],["$H",u],["$W",a],["$M",f],["$y",c],["$D",d]].forEach((function(t){b[t[1]]=function(e){return this.$g(e,t[0],t[1])}})),w.extend=function(t,e){return t.$i||(t(e,_,w),t.$i=!0),w},w.locale=S,w.isDayjs=D,w.unix=function(t){return w(1e3*t)},w.en=p[g],w.Ls=p,w.p={},w},"object"==("undefined"==typeof exports?"undefined":n(exports))&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t="undefined"!=typeof globalThis?globalThis:t||self).dayjs=e();
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/npm/dayjs/dayjs.min.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/actions/skuCardClicked.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.skuCardClicked=function(s){var i=s||{},d=i.skuItem,r=i.lxMcBid,t=i.index,l=i.supplyId,n=d||{},a=n.referUrl,o=n.skuId;a&&(r&&e.default.click(r,{index_id:t,item_id:l,sku_id:o,button_name:"拉起商详"}),(0,u.default)(a))};var e=s(require("../base/lx.js")),u=s(require("../bussiness/jumpToSkuDetail.js"));function s(e){return e&&e.__esModule?e:{default:e}}
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/actions/skuCardClicked.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=Component;exports.default=e;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/fen2Yuan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=require("../../../../utils/fen2Yuan/index.js").fen2Yuan;exports.default=e;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/fen2Yuan.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;exports.default={projects:{marketing:{sideHustles:{index_banner:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/d50e8.png",left_white_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/baf08.png",right_gray_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/1a166.png",introduction_copywriting:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/d5c3e.png",empty:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/b03c2.png",question_white:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/6eb11.png",question_mark:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/64c85.png",offline:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/20858.png",close:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/b03c2.png",copy:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/58975.png",photos_album:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/7341f.png",wechat_logo:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/9913e.png",notice:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/4e7e3.png",question:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/64c85.png",back_to_top:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/c3355.png",down_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/16dcf.png",sku_list_banner:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/15d24.png",introduction_selected_activity:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/73b81.png",introduction_selected_sku:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/efb2c.png",right_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/5faac5129a32999e59e4848529ca0aff.png",shop_consumption:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/41ec02f5c060ab80add9d368656ed1c3.png",sku_card_distance:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/5b175c4011e600f45fd691b942e54153.png",sku_list_no_data:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/398417d5de7cfab4f9fa3f3edc36f37c.png",solid_down_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/65eabfa6fc52587a35bbef056b9f88de.png",solid_orange_down_arrow:"https://s3plus.meituan.net/v1/mss_3c2140538bfd4beb8b8c7a60c8b254ed/grocery-mp-wxapp/tuanzhang/files/c73e08229bfca98a126b997dd9c9bc0e.png"}}}};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/images.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var t=new(function(){function t(){this._mtLogger=null}var e=t.prototype;return e.getMTLogger=function(){return this._mtLogger||(this._mtLogger=getApp().mtLogger),this._mtLogger},e.info=function(t,e){this.getMTLogger().info({tag:t,message:"#"+t+": "+e,extraInfo:e})},e.error=function(t,e){this.getMTLogger().error({tag:t,message:"#"+t+": "+e,extraInfo:e})},e.warn=function(t,e){this.getMTLogger().warn({tag:t,message:"#"+t+": "+e,extraInfo:e})},t}());exports.default=t;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=require("../../../../../npm/@analytics/wechat-sdk/lib/index.js"),i=new(function(){function i(){}var n=i.prototype;return n.view=function(i,n){e.moduleView(i,n)},n.click=function(i,n){e.moduleClick(i,n)},n.pv=function(i,n){e.pageView(i,n)},i}());exports.default=i;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/network.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=a(require("./log.js")),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),n=a(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),r=require("./type.js"),o=["extra"];function a(e){return e&&e.__esModule?e:{default:e}}function i(){return(i=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var s="mtpt_yxgh_network_module",u=getApp(),d=new(function(){function a(){this.basicOptions={method:"GET",header:{}}}return a.prototype.request=function(a){var d=a||{},l=d.extra,f=function(e,t){if(null==e)return{};var n,r,o={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(o[n]=e[n]);return o}(d,o),c=i({showLoading:!0,showError:function(e){wx.showToast({icon:"none",title:e.message||e.msg})}},l),g=c.showLoading;g&&wx.showLoading({title:""});var p=Object.assign({},this.basicOptions,f),h={utm_term:(null==u?void 0:u.version)||""};return new Promise((function(o,a){(0,t.request)(i({},p,{header:i({},p.header,{userid:u.globalData.userId||"",token:u.globalData.token||"","x-passport-token":u.globalData.token||""}),useSign:!0,useSignAndSiua:!0,data:p&&p.data?i({},p.data,h):h})).then((function(t){g&&wx.hideLoading();var i=t.data||{};if(5==+i.code)e.default.info(s,"未登录，跳转登录页ing.."),wx.showToast({title:"登陆状态已过期，请您重新登陆",icon:"none",duration:2e3}),a(new Error("token:expired")),u.accountSDK.login().then((function(){u.globalData.token&&(n.default.emit(r.GlobalEventName.LOGIN),e.default.info(s,"登录成功，已获取到token"))}));else if(0==+i.code)e.default.info(s,"请求成功，返回数据是:"+JSON.stringify(t.data&&t.data.data)),o(t.data&&t.data.data);else{var d=i&&(i.msg||i.message||i.error&&i.error.msg)||"服务器异常，请稍后再试";"function"==typeof c.showError&&setTimeout((function(){c.showError(new Error(d))}),0),a(new Error(d))}})).catch((function(t){g&&wx.hideLoading(),e.default.error(s,"请求失败，错误原因是:"+JSON.stringify(t)),a(t)}))}))},a}());exports.default=d;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/network.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=Page;exports.default=e;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/router.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");exports.__esModule=!0;var e,r=require("../../../../../npm/@mtfe/mt-weapp-url/url.js"),n=(e=require("./log.js"))&&e.__esModule?e:{default:e},o=["delay","success","fail"];function i(){return(i=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t}).apply(this,arguments)}function a(){a=function(){return e};var e={},r=Object.prototype,n=r.hasOwnProperty,o=Object.defineProperty||function(t,e,r){t[e]=r.value},i="function"==typeof Symbol?Symbol:{},c=i.iterator||"@@iterator",u=i.asyncIterator||"@@asyncIterator",s=i.toStringTag||"@@toStringTag";function f(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{f({},"")}catch(t){f=function(t,e,r){return t[e]=r}}function l(t,e,r,n){var i=e&&e.prototype instanceof v?e:v,a=Object.create(i.prototype),c=new j(n||[]);return o(a,"_invoke",{value:k(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=l;var p={};function v(){}function d(){}function y(){}var g={};f(g,c,(function(){return this}));var w=Object.getPrototypeOf,m=w&&w(w(T([])));m&&m!==r&&n.call(m,c)&&(g=m);var x=y.prototype=v.prototype=Object.create(g);function b(t){["next","throw","return"].forEach((function(e){f(t,e,(function(t){return this._invoke(e,t)}))}))}function L(e,r){function i(o,a,c,u){var s=h(e[o],e,a);if("throw"!==s.type){var f=s.arg,l=f.value;return l&&"object"==t(l)&&n.call(l,"__await")?r.resolve(l.__await).then((function(t){i("next",t,c,u)}),(function(t){i("throw",t,c,u)})):r.resolve(l).then((function(t){f.value=t,c(f)}),(function(t){return i("throw",t,c,u)}))}u(s.arg)}var a;o(this,"_invoke",{value:function(t,e){function n(){return new r((function(r,n){i(t,e,r,n)}))}return a=a?a.then(n,n):n()}})}function k(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=E(a,r);if(c){if(c===p)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=h(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function E(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,E(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),p;var o=h(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,p;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,p):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,p)}function O(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function _(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function j(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function T(t){if(t){var e=t[c];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var r=-1,o=function e(){for(;++r<t.length;)if(n.call(t,r))return e.value=t[r],e.done=!1,e;return e.value=void 0,e.done=!0,e};return o.next=o}}return{next:G}}function G(){return{value:void 0,done:!0}}return d.prototype=y,o(x,"constructor",{value:y,configurable:!0}),o(y,"constructor",{value:d,configurable:!0}),d.displayName=f(y,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===d||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,f(t,s,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},b(L.prototype),f(L.prototype,u,(function(){return this})),e.AsyncIterator=L,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new L(l(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},b(x),f(x,s,"Generator"),f(x,c,(function(){return this})),f(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=T,j.prototype={constructor:j,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(_),!t)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function r(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var c=n.call(i,"catchLoc"),u=n.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),p},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),_(r),p}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;_(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:T(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),p}},e}function c(t,e,r,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void r(t)}c.done?e(u):Promise.resolve(u).then(n,o)}function u(t){return function(){var e=this,r=arguments;return new Promise((function(n,o){var i=t.apply(e,r);function a(t){c(i,n,o,a,u,"next",t)}function u(t){c(i,n,o,a,u,"throw",t)}a(void 0)}))}}var s,f,l="mtpt_side_hustles_router";exports.ERouteMode=s,(f=s||(exports.ERouteMode=s={}))[f.RedirectTo=0]="RedirectTo",f[f.NavigateTo=1]="NavigateTo",f[f.SwitchTab=2]="SwitchTab",f[f.Relaunch=3]="Relaunch",f[f.NavigateBack=4]="NavigateBack";var h={0:wx.redirectTo.bind(wx),1:wx.navigateTo.bind(wx),2:wx.switchTab.bind(wx),3:wx.reLaunch.bind(wx),4:wx.navigateBack.bind(wx)},p=new(function(){function t(){this.defaultOption={fail:function(){},success:function(){},complete:function(){},delay:200,isUseTitans:!1}}var e=t.prototype;return e.goto=function(t,e,r){return this.baseGoto(1,t,e,r)},e.relaunch=function(t,e,r){return this.baseGoto(3,t,e,r)},e.redirect=function(t,e,r){return this.baseGoto(0,t,e,r)},e.goBack=function(t,e){return this.baseBack(t,e)},e.baseBack=function(){var t=u(a().mark((function t(e,r){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){var o,i;wx.navigateBack({delta:e,success:(i=u(a().mark((function e(o){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(null==r||!r.success){e.next=3;break}return e.next=3,r.success(o);case 3:n.default.info(l,"navigateBack成功"),t(o);case 5:case"end":return e.stop()}}),e)}))),function(t){return i.apply(this,arguments)}),fail:(o=u(a().mark((function e(o){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(null==r||!r.fail){e.next=3;break}return e.next=3,r.fail(o);case 3:n.default.error(l,"跳转失败"),t(o);case 5:case"end":return e.stop()}}),e)}))),function(t){return o.apply(this,arguments)})})})));case 1:case"end":return t.stop()}}),t)})));return function(e,r){return t.apply(this,arguments)}}(),e.baseGoto=function(t,e,n,c){var s=n?(0,r.stringify)(n):"",f=Object.assign({},this.defaultOption,c),l=(f.delay,f.success,f.fail,function(t,e){if(null==t)return{};var r,n,o={},i=Object.keys(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||(o[r]=t[r]);return o}(f,o));return new Promise((function(r){var n,o;h[t](i({url:s?e+"?"+s:e,success:(o=u(a().mark((function t(e){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f.success(e);case 2:r(e);case 3:case"end":return t.stop()}}),t)}))),function(t){return o.apply(this,arguments)}),fail:(n=u(a().mark((function t(e){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f.fail(e);case 2:r(e);case 3:case"end":return t.stop()}}),t)}))),function(t){return n.apply(this,arguments)})},l))}))},t}());exports.default=p;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/router.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/base/type.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e;exports.__esModule=!0,exports.GlobalEventName=void 0,exports.GlobalEventName=e,(e||(exports.GlobalEventName=e={})).LOGIN="login";
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/base/type.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/UIUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var s=require("../../../../utils/UIUtils.js").UIUtils;exports.default=s;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/UIUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var t=require("./type.js");exports.IHistoryBodyData=t.IHistoryBodyData,exports.IOrderData=t.IOrderData,exports.OrderList=t.OrderList;var e,r=(e=require("../../base/network.js"))&&e.__esModule?e:{default:e},o="https://grocery-gh.meituan.com",a=function(){wx.showToast({icon:"none",title:"网络异常，请稍后再试",duration:2e3})},u={getSupplyList:function(t){return r.default.request({url:o+"/api/g/groupleader/growth/bapi/distribution/mmpSupplyList",method:"GET",header:{},data:t,extra:{showError:a}})},getSkuList:function(t){return r.default.request({url:o+"/api/g/groupleader/growth/bapi/distribution/mmpSupplySkuList",method:"GET",header:{},data:t,extra:{showError:a}})},getSkuListExtraInfo:function(t){return r.default.request({url:o+"/api/g/groupleader/growth/bapi/distribution/mmpSkuListExtraInfo",method:"GET",header:{},data:t,extra:{showError:a}})},getShareItemInfo:function(t){return r.default.request({url:o+"/api/g/groupleader/growth/bapi/distribution/mmpShareItem",method:"GET",header:{},data:t,extra:{showError:null}})},getOrderHistory:function(t,e){},getTotalIncome:function(){},getAgreementSigned:function(){},getAgreementInfo:function(){},signAgreement:function(){}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/api/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/api/type.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/api/type.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/handleSKUCardClick.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");function r(){r=function(){return e};var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function l(t,r,e,n){var o=r&&r.prototype instanceof v?r:v,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=l;var p={};function v(){}function y(){}function d(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(P([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=d.prototype=v.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var f=s(r[i],r,a);if("throw"!==f.type){var h=f.arg,l=h.value;return l&&"object"==t(l)&&o.call(l,"__await")?e.resolve(l.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(l).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function P(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:G}}function G(){return{value:void 0,done:!0}}return y.prototype=d,i(x,"constructor",{value:d,configurable:!0}),i(d,"constructor",{value:y,configurable:!0}),y.displayName=h(d,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===y||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,d):(t.__proto__=d,h(t,f,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(l(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,f,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=P,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:P(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}function e(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function n(){var t;return t=r().mark((function t(e,n){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case 1:case"end":return t.stop()}}),t)})),(n=function(){var r=this,n=arguments;return new Promise((function(o,i){var a=t.apply(r,n);function c(t){e(a,o,i,c,u,"next",t)}function u(t){e(a,o,i,c,u,"throw",t)}c(void 0)}))}).apply(this,arguments)}exports.__esModule=!0,exports.default=function(t,r){return n.apply(this,arguments)};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/handleSKUCardClick.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/jumpHome.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=function(){r.default.redirect("/index/pages/home/home")};var e,r=(e=require("../base/router.js"))&&e.__esModule?e:{default:e};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/jumpHome.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/jumpToSkuDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");exports.__esModule=!0,exports.default=function(t){return i.apply(this,arguments)};var r,e=(r=require("../base/router.js"))&&r.__esModule?r:{default:r};function n(){n=function(){return r};var r={},e=Object.prototype,o=e.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function l(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{l({},"")}catch(t){l=function(t,r,e){return t[r]=e}}function h(t,r,e,n){var o=r&&r.prototype instanceof v?r:v,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}r.wrap=h;var p={};function v(){}function d(){}function y(){}var g={};l(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(P([])));w&&w!==e&&o.call(w,c)&&(g=w);var x=y.prototype=v.prototype=Object.create(g);function b(t){["next","throw","return"].forEach((function(r){l(t,r,(function(t){return this._invoke(r,t)}))}))}function L(r,e){function n(i,a,c,u){var f=s(r[i],r,a);if("throw"!==f.type){var l=f.arg,h=l.value;return h&&"object"==t(h)&&o.call(h,"__await")?e.resolve(h.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(h).then((function(t){l.value=t,c(l)}),(function(t){return n("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function j(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function O(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(j,this),this.reset(!0)}function P(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:G}}function G(){return{value:void 0,done:!0}}return d.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:d,configurable:!0}),d.displayName=l(y,f,"GeneratorFunction"),r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===d||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,l(t,f,"GeneratorFunction")),t.prototype=Object.create(x),t},r.awrap=function(t){return{__await:t}},b(L.prototype),l(L.prototype,u,(function(){return this})),r.AsyncIterator=L,r.async=function(t,e,n,o,i){void 0===i&&(i=Promise);var a=new L(h(t,e,n,o),i);return r.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},b(x),l(x,f,"Generator"),l(x,c,(function(){return this})),l(x,"toString",(function(){return"[object Generator]"})),r.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},r.values=P,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(O),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),O(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;O(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:P(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},r}function o(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function i(){var t;return t=n().mark((function t(r){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.default.goto(r);case 1:case"end":return t.stop()}}),t)})),(i=function(){var r=this,e=arguments;return new Promise((function(n,i){var a=t.apply(r,e);function c(t){o(a,n,i,c,u,"next",t)}function u(t){o(a,n,i,c,u,"throw",t)}c(void 0)}))}).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/jumpToSkuDetail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/mmpEnvUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.isMMP=function(){return!1};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/mmpEnvUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/navigateToSkuList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");exports.__esModule=!0;var r,e=(r=require("../base/router.js"))&&r.__esModule?r:{default:r};function n(){n=function(){return r};var r={},e=Object.prototype,o=e.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",h=a.toStringTag||"@@toStringTag";function s(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{s({},"")}catch(t){s=function(t,r,e){return t[r]=e}}function l(t,r,e,n){var o=r&&r.prototype instanceof v?r:v,a=Object.create(o.prototype),u=new k(n||[]);return i(a,"_invoke",{value:E(t,e,u)}),a}function f(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}r.wrap=l;var p={};function v(){}function d(){}function y(){}var g={};s(g,u,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(G([])));w&&w!==e&&o.call(w,u)&&(g=w);var x=y.prototype=v.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){s(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,u,c){var h=f(r[i],r,a);if("throw"!==h.type){var s=h.arg,l=s.value;return l&&"object"==t(l)&&o.call(l,"__await")?e.resolve(l.__await).then((function(t){n("next",t,u,c)}),(function(t){n("throw",t,u,c)})):e.resolve(l).then((function(t){s.value=t,u(s)}),(function(t){return n("throw",t,u,c)}))}c(h.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var u=_(a,e);if(u){if(u===p)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var c=f(t,r,e);if("normal"===c.type){if(n=e.done?"completed":"suspendedYield",c.arg===p)continue;return{value:c.arg,done:e.done}}"throw"===c.type&&(n="completed",e.method="throw",e.arg=c.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=f(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function j(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function O(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(j,this),this.reset(!0)}function G(t){if(t){var r=t[u];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:P}}function P(){return{value:void 0,done:!0}}return d.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:d,configurable:!0}),d.displayName=s(y,h,"GeneratorFunction"),r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===d||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,s(t,h,"GeneratorFunction")),t.prototype=Object.create(x),t},r.awrap=function(t){return{__await:t}},L(b.prototype),s(b.prototype,c,(function(){return this})),r.AsyncIterator=b,r.async=function(t,e,n,o,i){void 0===i&&(i=Promise);var a=new b(l(t,e,n,o),i);return r.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),s(x,h,"Generator"),s(x,u,(function(){return this})),s(x,"toString",(function(){return"[object Generator]"})),r.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},r.values=G,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(O),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var u=o.call(i,"catchLoc"),c=o.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),O(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;O(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:G(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},r}function o(t,r,e,n,o,i,a){try{var u=t[i](a),c=u.value}catch(t){return void e(t)}u.done?r(c):Promise.resolve(c).then(n,o)}function i(){var t;return t=n().mark((function t(r,o){var i,a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=r,a=(o||{}).supplyId,t.next=5,e.default.goto("/yxgh-side-hustles/pages/index/skuList",{supplyId:a,shareGhId:i._shareGhId,ch:i.data.ch});case 5:case"end":return t.stop()}}),t)})),(i=function(){var r=this,e=arguments;return new Promise((function(n,i){var a=t.apply(r,e);function u(t){o(a,n,i,u,c,"next",t)}function c(t){o(a,n,i,u,c,"throw",t)}u(void 0)}))}).apply(this,arguments)}exports.default=function(t,r){return i.apply(this,arguments)};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/navigateToSkuList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/onLoad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=function(u,n){var d=u,a=getApp();wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),d.data.ch=+(n.ch||0),d._shareGhId=n.shareGhId,d._selectedSupplyId=n.supplyId,d._selectedSupplyType=n.type,d._selectedSupplySkuId=n.skuId,d._selectedSupplySpuId=n.spuId,d._selectedSupplyPoiId=n.poiId,t.default.on(p.GlobalEventName.LOGIN,(function(){d.init()})),a.accountSDK.login().then((function(){d.init()})),e.default.info(s,JSON.stringify(n))};var e=u(require("../base/log.js")),t=u(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),p=require("../base/type.js");function u(e){return e&&e.__esModule?e:{default:e}}var s="main_page_onload";
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/onLoad.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/onShareAppMessage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");exports.__esModule=!0;var r=require("../../constant.js"),e=o(require("../base/log.js")),n=o(require("api/index.js"));function o(t){return t&&t.__esModule?t:{default:t}}function i(){i=function(){return r};var r={},e=Object.prototype,n=e.hasOwnProperty,o=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",s=a.toStringTag||"@@toStringTag";function l(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{l({},"")}catch(t){l=function(t,r,e){return t[r]=e}}function h(t,r,e,n){var i=r&&r.prototype instanceof d?r:d,a=Object.create(i.prototype),u=new O(n||[]);return o(a,"_invoke",{value:E(t,e,u)}),a}function f(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}r.wrap=h;var p={};function d(){}function v(){}function y(){}var g={};l(g,u,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(k([])));w&&w!==e&&n.call(w,u)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){l(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function i(o,a,u,c){var s=f(r[o],r,a);if("throw"!==s.type){var l=s.arg,h=l.value;return h&&"object"==t(h)&&n.call(h,"__await")?e.resolve(h.__await).then((function(t){i("next",t,u,c)}),(function(t){i("throw",t,u,c)})):e.resolve(h).then((function(t){l.value=t,u(l)}),(function(t){return i("throw",t,u,c)}))}c(s.arg)}var a;o(this,"_invoke",{value:function(t,r){function n(){return new e((function(e,n){i(t,r,e,n)}))}return a=a?a.then(n,n):n()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var u=_(a,e);if(u){if(u===p)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var c=f(t,r,e);if("normal"===c.type){if(n=e.done?"completed":"suspendedYield",c.arg===p)continue;return{value:c.arg,done:e.done}}"throw"===c.type&&(n="completed",e.method="throw",e.arg=c.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=f(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function I(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function O(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(I,this),this.reset(!0)}function k(t){if(t){var r=t[u];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,o=function r(){for(;++e<t.length;)if(n.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return o.next=o}}return{next:G}}function G(){return{value:void 0,done:!0}}return v.prototype=y,o(x,"constructor",{value:y,configurable:!0}),o(y,"constructor",{value:v,configurable:!0}),v.displayName=l(y,s,"GeneratorFunction"),r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,l(t,s,"GeneratorFunction")),t.prototype=Object.create(x),t},r.awrap=function(t){return{__await:t}},L(b.prototype),l(b.prototype,c,(function(){return this})),r.AsyncIterator=b,r.async=function(t,e,n,o,i){void 0===i&&(i=Promise);var a=new b(h(t,e,n,o),i);return r.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),l(x,s,"Generator"),l(x,u,(function(){return this})),l(x,"toString",(function(){return"[object Generator]"})),r.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},r.values=k,O.prototype={constructor:O,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var u=n.call(i,"catchLoc"),c=n.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var o=this.tryEntries[e];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:k(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},r}function a(t,r,e,n,o,i,a){try{var u=t[i](a),c=u.value}catch(t){return void e(t)}u.done?r(c):Promise.resolve(c).then(n,o)}exports.default=function(t,o,u){var c,s=o.target.dataset||{},l=s.supplyId,h=s.type,f=s.skuItem;return c=r.ESupplyOrganizeType.SINGLE===h?{shareGhId:u,supplyId:l,type:h,skuId:f&&f.skuId||"",spuId:f&&f.spuId||"",poiId:f&&f.poiId||""}:{shareGhId:u,supplyId:l,type:h},new Promise(function(){var t,r=(t=i().mark((function t(r,o){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.default.getShareItemInfo(c).then((function(t){var e=t.miniProgramCard||{},n=e.title,o=e.path,i=e.imageUrl;if(!(n&&o&&i))throw new Error("#分享参数异常");r({title:n,imageUrl:i,path:o})})).catch((function(t){e.default.error("side_hustles_adaptor_on_share_app_message","调起分享失败："+t.message),o(t)}));case 1:case"end":return t.stop()}}),t)})),function(){var r=this,e=arguments;return new Promise((function(n,o){var i=t.apply(r,e);function u(t){a(i,n,o,u,c,"next",t)}function c(t){a(i,n,o,u,c,"throw",t)}u(void 0)}))});return function(t,e){return r.apply(this,arguments)}}())};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/onShareAppMessage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/onShow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=function(e){};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/onShow.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/onUnload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.default=function(e){};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/onUnload.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/preCheckBeforeShare.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");function r(){r=function(){return e};var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function l(t,r,e,n){var o=r&&r.prototype instanceof v?r:v,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=l;var p={};function v(){}function y(){}function d(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(P([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=d.prototype=v.prototype=Object.create(g);function b(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function L(r,e){function n(i,a,c,u){var f=s(r[i],r,a);if("throw"!==f.type){var h=f.arg,l=h.value;return l&&"object"==t(l)&&o.call(l,"__await")?e.resolve(l.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(l).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function P(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:G}}function G(){return{value:void 0,done:!0}}return y.prototype=d,i(x,"constructor",{value:d,configurable:!0}),i(d,"constructor",{value:y,configurable:!0}),y.displayName=h(d,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===y||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,d):(t.__proto__=d,h(t,f,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},b(L.prototype),h(L.prototype,u,(function(){return this})),e.AsyncIterator=L,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new L(l(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},b(x),h(x,f,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=P,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:P(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}function e(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function n(){var t;return t=r().mark((function t(e){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",!0);case 1:case"end":return t.stop()}}),t)})),(n=function(){var r=this,n=arguments;return new Promise((function(o,i){var a=t.apply(r,n);function c(t){e(a,o,i,c,u,"next",t)}function u(t){e(a,o,i,c,u,"throw",t)}c(void 0)}))}).apply(this,arguments)}exports.__esModule=!0,exports.default=function(t){return n.apply(this,arguments)};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/preCheckBeforeShare.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/bussiness/shareSupply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");function r(){r=function(){return e};var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function l(t,r,e,n){var o=r&&r.prototype instanceof v?r:v,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=l;var p={};function v(){}function y(){}function d(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(P([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=d.prototype=v.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var f=s(r[i],r,a);if("throw"!==f.type){var h=f.arg,l=h.value;return l&&"object"==t(l)&&o.call(l,"__await")?e.resolve(l.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(l).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function P(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:G}}function G(){return{value:void 0,done:!0}}return y.prototype=d,i(x,"constructor",{value:d,configurable:!0}),i(d,"constructor",{value:y,configurable:!0}),y.displayName=h(d,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===y||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,d):(t.__proto__=d,h(t,f,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(l(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,f,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=P,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:P(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}function e(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function n(){var t;return t=r().mark((function t(e,n){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case 1:case"end":return t.stop()}}),t)})),(n=function(){var r=this,n=arguments;return new Promise((function(o,i){var a=t.apply(r,n);function c(t){e(a,o,i,c,u,"next",t)}function u(t){e(a,o,i,c,u,"throw",t)}c(void 0)}))}).apply(this,arguments)}exports.__esModule=!0,exports.default=function(t,r){return n.apply(this,arguments)};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/bussiness/shareSupply.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/adaptor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=S(require("base/log.js")),s=S(require("base/network.js")),u=S(require("base/router.js")),r=S(require("base/page.js")),a=S(require("base/lx.js")),i=S(require("base/component.js")),l=S(require("base/images.js")),d=S(require("base/fen2Yuan.js")),n=S(require("bussiness/preCheckBeforeShare.js")),o=S(require("bussiness/onShareAppMessage.js")),t=S(require("bussiness/shareSupply.js")),f=S(require("bussiness/navigateToSkuList.js")),j=S(require("bussiness/handleSKUCardClick.js")),q=S(require("bussiness/jumpHome.js")),b=S(require("bussiness/UIUtils.js")),p=S(require("bussiness/onLoad.js")),k=S(require("bussiness/onShow.js")),C=S(require("bussiness/onUnload.js")),c=require("bussiness/mmpEnvUtil.js"),h=require("actions/skuCardClicked.js");function S(e){return e&&e.__esModule?e:{default:e}}var M={Page:r.default,Component:i.default,Images:l.default,networkModule:s.default,codeLog:e.default,routerModule:u.default,lxModule:a.default,fen2Yuan:d.default,preCheckBeforeShare:n.default,shareSupply:t.default,navigateToSkuList:f.default,handleSKUCardClick:j.default,jumpHome:q.default,UIUtils:b.default,onShareAppMessage:o.default,onUnload:C.default,onLoad:p.default,onShow:k.default,isMMP:c.isMMP,skuCardClicked:h.skuCardClicked};exports.default=M;
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/adaptor/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var _,I,D,O;exports.__esModule=!0,exports.LX_CONFIG={INDEX:{CID:"c_youxuan_fjo8tl1d",INCOME_MODULE_MV_BID:"",SUPPLY_CARD_MV_BID:"b_youxuan_q078k7lw_mv",CONTRACT_MODAL_MV_ID:"",CONTRACT_MODAL_MC_ID:"",HISTORY_ENTRY_MC_ID:"",SUPPLY_CARD_SHARE_BTN_MC_BID:"b_youxuan_3sotde7h_mc",SUPPLY_CARD_RULE_EXPLAIN_MC_BID:"b_youxuan_q6u1jvjs_mc",INCOME_BRIEF_QUESTION_MARK_MC_BID:""},SKU_LIST:{CID:"c_youxuan_jh8pjh92",SKU_CARD_MV_BID:"b_youxuan_mnzidrh7_mv",SKU_CARD_MC_BID:"b_youxuan_mnzidrh7_mc",FILTER_MV_BID:"b_youxuan_xyyzqxpc_mv",FILTER_MC_BID:"b_youxuan_xyyzqxpc_mc"},CONTRACT:{SIGN_MC_BID:""},HISTORY:{FILTER_MC_BID:"",ORDER_ITEM_EXPAND_BID:"",INCOME_BRIEF_QUESTION_MARK_MC_BID:"",ORDER_QUESTION_MARK_MC_BID:""},SHARE_MODULE:{POSTER_MV_BID:"",SAVE_POSTER_MC_BID:"",SAVE_TO_CLIPBOARD_MC_BID:"",SHARE_TO_WECHAT_MC_BID:""}},exports.ESupplyOrganizeType=_,(I=_||(exports.ESupplyOrganizeType=_={}))[I.SINGLE=1]="SINGLE",I[I.GROUP=2]="GROUP",exports.ESupplySourceType=D,(O=D||(exports.ESupplySourceType=D={}))[O.WAIMAI=1]="WAIMAI",O[O.GOODS=2]="GOODS",O[O.FOODS=3]="FOODS",exports.CONTRACT_DIALOG={title:"协议签署提示",content:"为保障你的权益，确保顺利赚取服务费，请签署《营销推广服务协议》",confirmButtonText:"去签署"};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/pages/index/types/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o,p;exports.__esModule=!0,exports.ESupplyCardPositionType=void 0,exports.ESupplyCardPositionType=o,(p=o||(exports.ESupplyCardPositionType=o={}))[p.Fixed=1]="Fixed",p[p.Normal=2]="Normal";
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/pages/index/types/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/utils/UIUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var t=function(){function t(){}return t.rpx2Px=function(t,n){var e=t/750*this.getWindowWidth();return n&&(e=parseInt(String(e),10)),e},t.px2Rpx=function(t,n){var e=750*t/this.getWindowWidth();return n&&(e=parseInt(String(e),10)),e},t.getWindowWidth=function(){return this.windowWidth||(this.windowWidth=wx.getSystemInfoSync().windowWidth),this.windowWidth},t.getWindowHeight=function(){return this.windowHeight||(this.windowHeight=this.systemInfo.windowHeight),this.windowHeight},t.getMenuButtonBoundingClientRectTop=function(){return this.getCapsuleInfo||(this.capsuleInfo=wx.getMenuButtonBoundingClientRect()),this.capsuleInfo.top},t.getStatusBarHeightForRpx=function(){var t=this.systemInfo.statusBarHeight;return this.calcHeight(t)},t.getNavBarHeightForRpx=function(){var t=this.systemInfo.system?44:48;return this.calcHeight(t)},t.getStatusBarHeight=function(){return this.systemInfo.statusBarHeight},t.getCapsuleInfoOut=function(){return 0!==this.capsuleInfo.width?this.capsuleInfo:this.systemInfo.system?{width:87,height:32,defaultNavBarHeight:44}:{width:95,height:32,defaultNavBarHeight:48}},t.getNavBarHeight=function(){var t=this.systemInfo.statusBarHeight,n=this.getCapsuleInfoOut();return n.top?2*(n.top-t)+n.height:n.defaultNavBarHeight},t.calcHeight=function(t){var n=750/this.systemInfo.windowWidth;return Math.floor(t*n)},t.getCapsuleInfo=function(){return this.capsuleInfo||(this.capsuleInfo=wx.getMenuButtonBoundingClientRect()),this.capsuleInfo},t}();exports.UIUtils=t,t.systemInfo=wx.getSystemInfoSync(),t.capsuleInfo=wx.getMenuButtonBoundingClientRect();
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/utils/UIUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/utils/fen2Yuan/fen2Yuan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./toRoundFixed.js");module.exports=exports=function(o,r){if(void 0===r&&(r=2),void 0!==o)return"number"!=typeof o?o:e(o/100,r)};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/utils/fen2Yuan/fen2Yuan.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/utils/fen2Yuan/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./fen2Yuan.js"),r=require("./toRoundFixed.js");module.exports=exports={fen2Yuan:e,toRoundFixed:r};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/utils/fen2Yuan/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("yxgh-side-hustles/utils/fen2Yuan/toRoundFixed.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=exports=function(r,e){if(void 0===e&&(e=0),void 0!==r){if("number"!=typeof r||"number"!=typeof e)return"";var t=r.toString(),i=t.indexOf("."),n="";if(i<0){for(var o=0;o<e;o++)n+="0";return t+"."+n}var f=t.length-1-i;if(f<=e){for(o=0;o<e-f;o++)n+="0";return t+n}var u=t.split(""),s=i+e;if(u[s+1]>4)for(s===i&&--s,u[s]=parseInt(u[s])+1;s>0&&10===u[s];)u[s]=0,--s===i&&--s,u[s]=parseInt(u[s])+1;return 0===e&&e--,u.slice(0,i+e+1).join("")}};
},{isPage:false,isComponent:false,currentFile:'yxgh-side-hustles/utils/fen2Yuan/toRoundFixed.js'});$gwx103_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_0 || [];
function gz$gwx103_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_0=true;
var x=['./yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'] = [$gwx103_XC_0, './yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'] = $gwx103_XC_0( './yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.js";define("yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../constant.js");(0,((e=require("../../base/component.js"))&&e.__esModule?e:{default:e}).default)({properties:{supplyId:{type:Number,value:0},skuItem:{type:Object,value:{}},index:{type:Number,value:0}},data:{ESupplyOrganizeType:t.ESupplyOrganizeType},methods:{},observers:{}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.js'});require("yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.js");$gwx103_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_1 || [];
function gz$gwx103_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleFilterTap'])
Z([a,[3,'filter '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'']]])
Z([3,'展开按钮'])
Z([a,[3,'expand '],[[2,'?:'],[[7],[3,'isActivated']],[1,'reverse'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[7],[3,'solidOrangeDownArrowImg']],[[7],[3,'solidDownArrowImg']]])
Z([[2,'>'],[[6],[[7],[3,'options']],[3,'length']],[1,0]])
Z([1,true])
Z([a,[3,'popup '],[[2,'?:'],[[7],[3,'isActivated']],[1,'visible'],[1,'']]])
Z([3,'content'])
Z([[7],[3,'isCascade']])
Z([3,'option-container'])
Z([3,'option-list main'])
Z(z[6])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'children']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'children']],[3,'length']],[1,0]]])
Z([3,'option-list secondary'])
Z(z[6])
Z([3,'option-list-wrap'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_1=true;
var x=['./yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_1_1()
var oD=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['alt',2,'class',1,'src',2],[],e,s,gg)
_(oD,fE)
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'view',['catch:touchmove',6,'class',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',10,e,s,gg)
var lK=_mz(z,'scroll-view',['class',11,'scrollY',1],[],e,s,gg)
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
var aL=_mz(z,'scroll-view',['class',14,'scrollY',1],[],e,s,gg)
_(oJ,aL)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
_(oH,cI)
}
else{oH.wxVkey=2
var tM=_mz(z,'scroll-view',['class',16,'scrollY',1],[],e,s,gg)
_(oH,tM)
}
oH.wxXCkey=1
oH.wxXCkey=3
oH.wxXCkey=3
_(cF,hG)
_(xC,cF)
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'] = [$gwx103_XC_1, './yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'] = $gwx103_XC_1( './yxgh-side-hustles/pages/index/components/custom-selector/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/custom-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/custom-selector/index.js";define("yxgh-side-hustles/pages/index/components/custom-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../adaptor/base/log.js")),t=r(require("../../adaptor/base/lx.js")),a=r(require("../../adaptor/index.js"));function r(e){return e&&e.__esModule?e:{default:e}}var s="SIDE_HUSTLES_CUSTOM_SELECTOR";a.default.Component({options:{virtualHost:!0},properties:{name:{type:String,value:""},options:{type:Array,value:[]},placeholder:{type:String,value:""},isCascade:{type:Boolean,value:!1},isActivated:{type:Boolean,value:!1},lxMVBid:{type:String,value:""},lxMCBid:{type:String,value:""}},data:{labelForDisplay:"",isSelected:!1,secondaryOptions:[],selectedPathNodes:[],observer:null,solidDownArrowImg:a.default.Images.projects.marketing.sideHustles.solid_down_arrow,solidOrangeDownArrowImg:a.default.Images.projects.marketing.sideHustles.solid_orange_down_arrow},lifetimes:{attached:function(){var e=this,a=this.properties,r=a.name,s=a.lxMVBid;this.data.observer&&this.data.observer.disconnect(),this.data.observer=this.createIntersectionObserver({}),this.data.observer.relativeToViewport().observe(".filter",(function(a){a.intersectionRatio>0&&(t.default.view(s,{tab_name:r}),e.data.observer.disconnect())}))}},methods:{handleSelect:function(e){var t=this.data.selectedPathNodes,a=e.currentTarget.dataset||{},r=a.item,s=a.depth,i=a.isLeaf,o=t.slice(0,s);if(o.push(r),this.setData({selectedPathNodes:o}),i){var n=t.length>0?t[t.length-1]:void 0;n&&n.value===r.value||(this.setData({labelForDisplay:r.label}),this.triggerEvent("change",{value:r.value,context:o}))}},handleFilterTap:function(){var e=this.properties,a=e.name,r=e.isActivated,s=e.lxMCBid;s&&t.default.click(s,{tab_name:a}),r?this.triggerEvent("close"):this.triggerEvent("focused",{filterId:a})},handleMaskTap:function(){this.triggerEvent("close")}},observers:{"options,isCascade":function(t,a){if(Array.isArray(t)){var r=t.some((function(e){return e&&e.children}));(r&&!a||!r&&a)&&e.default.error(s,"数据类型异常。isCascade:"+String(a)+", options:"+JSON.stringify(t))}else e.default.error(s,"数据类型异常。入参options应为Array")},labelForDisplay:function(e){this.setData({isSelected:!!e})}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/custom-selector/index.js'});require("yxgh-side-hustles/pages/index/components/custom-selector/index.js");$gwx103_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_2 || [];
function gz$gwx103_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'isActivated']])
Z([1,true])
Z([[7],[3,'lxMCBid']])
Z([[7],[3,'lxMVBid']])
Z([3,'area'])
Z([[7],[3,'computedOptions']])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_2=true;
var x=['./yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_2_1()
var bO=_mz(z,'bdea',['bind:change',0,'bind:close',1,'bind:focused',1,'isActivated',2,'isCascade',3,'lxMCBid',4,'lxMVBid',5,'name',6,'options',7,'placeholder',8],[],e,s,gg)
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = [$gwx103_XC_2, './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = $gwx103_XC_2( './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/list-filters/area-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js";define("yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../adaptor/index.js"))&&t.__esModule?t:{default:t},r=require("../../../constant.js");function a(t){return function(t){if(Array.isArray(t))return n(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return n(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function n(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,a=new Array(e);r<e;r++)a[r]=t[r];return a}e.default.Component({options:{virtualHost:!0},properties:{districtData:{type:Array,value:[]},isActivated:{type:Boolean,value:!1},placeholder:{type:String,value:""}},data:{placeholder:"全城",computedOptions:[],lxMVBid:r.LX_CONFIG.SKU_LIST.FILTER_MV_BID,lxMCBid:r.LX_CONFIG.SKU_LIST.FILTER_MC_BID},methods:{handleClose:function(){this.triggerEvent("close")},handleFocused:function(t){var e=t.detail.filterId;this.triggerEvent("focused",{filterId:e})},handleChange:function(t){var e=t.detail,r=(e.value,e.context),a=r[0]&&r[0].value,n=r[1]&&r[1].value;this.triggerEvent("change",{districtId:a||"",areaId:n||""})}},observers:{districtData:function(t){if(Array.isArray(t)){var e=t.map((function(t){var e=t||{},r=e.districtId,n=e.districtName,i=e.bizAreas,o=[{label:"全部"+n,value:""}],l=Array.isArray(i)?i.map((function(t){return{label:t&&t.bizAreaName,value:t&&t.bizAreaId}})):[];return{label:n,value:r,children:Array.isArray(i)?[].concat(o,a(l)):void 0}}));this.setData({computedOptions:[].concat([{label:"全城",value:""}],a(e))})}}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js'});require("yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js");$gwx103_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_3 || [];
function gz$gwx103_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'isActivated']])
Z([1,false])
Z([[7],[3,'lxMCBid']])
Z([[7],[3,'lxMVBid']])
Z([3,'category'])
Z([[7],[3,'computedOptions']])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_3=true;
var x=['./yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_3_1()
var xQ=_mz(z,'bdea',['bind:change',0,'bind:close',1,'bind:focused',1,'isActivated',2,'isCascade',3,'lxMCBid',4,'lxMVBid',5,'name',6,'options',7,'placeholder',8],[],e,s,gg)
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'] = [$gwx103_XC_3, './yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'] = $gwx103_XC_3( './yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/list-filters/category-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.js";define("yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../adaptor/index.js"))&&t.__esModule?t:{default:t},r=require("../../../constant.js");function a(t){return function(t){if(Array.isArray(t))return n(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return n(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function n(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,a=new Array(e);r<e;r++)a[r]=t[r];return a}e.default.Component({options:{virtualHost:!0},properties:{categoryData:{type:Array,value:[]},isActivated:{type:Boolean,value:!1},placeholder:{type:String,value:""}},data:{computedOptions:[],lxMVBid:r.LX_CONFIG.SKU_LIST.FILTER_MV_BID,lxMCBid:r.LX_CONFIG.SKU_LIST.FILTER_MC_BID},methods:{handleClose:function(){this.triggerEvent("close")},handleFocused:function(t){var e=t.detail.filterId;this.triggerEvent("focused",{filterId:e})},handleChange:function(t){var e=t.detail.value;this.triggerEvent("change",{categoryId:e||""})}},observers:{categoryData:function(t){if(Array.isArray(t)){var e=t.map((function(t){var e=t||{},r=e.categoryId;return{label:e.categoryName,value:r}}));this.setData({computedOptions:[].concat([{label:"全部",value:""}],a(e))})}}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.js'});require("yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.js");$gwx103_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_4 || [];
function gz$gwx103_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'canScroll']],[1,''],[1,false]])
Z([3,'offline-container'])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[7],[3,'offlineImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_4=true;
var x=['./yxgh-side-hustles/pages/index/components/offline/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_4_1()
var fS=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var cT=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(fS,cT)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/offline/index.wxml'] = [$gwx103_XC_4, './yxgh-side-hustles/pages/index/components/offline/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/offline/index.wxml'] = $gwx103_XC_4( './yxgh-side-hustles/pages/index/components/offline/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/offline/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/offline/index.js";define("yxgh-side-hustles/pages/index/components/offline/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../adaptor/index.js"))&&e.__esModule?e:{default:e};t.default.Component({properties:{canScroll:Boolean},data:{offlineImage:t.default.Images.projects.marketing.sideHustles.offline},methods:{onRefresh:function(){this.triggerEvent("action"),t.default.codeLog.info("COMPONENT_OFF_LINE","点击刷新页面按钮")}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/offline/index.js'});require("yxgh-side-hustles/pages/index/components/offline/index.js");$gwx103_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_5 || [];
function gz$gwx103_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardClick'])
Z([a,[3,'card-container report-card-mv '],[[2,'?:'],[[7],[3,'isEmbed']],[1,'embed'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'processedSkuItem']],[[6],[[7],[3,'processedSkuItem']],[3,'skuId']]])
Z([3,'商品图片'])
Z([3,'img'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'itemImageUrl']])
Z([3,'info'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'referUrl']])
Z([3,'right-arrow-img'])
Z([[7],[3,'rightArrowImg']])
Z([3,'bottom'])
Z([3,'tips'])
Z([3,'tips-money'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'incomeAmountStr']])
Z([[6],[[7],[3,'processedSkuItem']],[3,'incomeRate']])
Z([[2,'!'],[[6],[[7],[3,'processedSkuItem']],[3,'referUrl']]])
Z([[6],[[7],[3,'processedSkuItem']],[3,'distance']])
Z([3,'tips-distance-img'])
Z([[7],[3,'skuDistanceImg']])
Z([3,'money'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'discount']])
Z([[6],[[7],[3,'processedSkuItem']],[3,'originalPriceByFen']])
Z([3,'share-button'])
Z([3,'share-sku-btn'])
Z(z[2])
Z([[7],[3,'processedSkuItem']])
Z([[7],[3,'supplyId']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_5=true;
var x=['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_5_1()
var oV=_mz(z,'view',['bindtap',0,'class',1,'data-index',1,'data-sku-id',2],[],e,s,gg)
var cW=_mz(z,'image',['alt',4,'class',1,'src',2],[],e,s,gg)
_(oV,cW)
var oX=_n('view')
_rz(z,oX,'class',7,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,8,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(lY,aZ)
}
var t1=_n('view')
_rz(z,t1,'class',11,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',12,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',13,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,14,e,s,gg)){x5.wxVkey=1
var f7=_v()
_(x5,f7)
if(_oz(z,15,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,16,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,17,e,s,gg)){b3.wxVkey=1
var c8=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(b3,c8)
}
b3.wxXCkey=1
b3.wxXCkey=3
_(t1,e2)
var h9=_n('view')
_rz(z,h9,'class',20,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,21,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,22,e,s,gg)){cAB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(t1,h9)
_(oX,t1)
var oBB=_mz(z,'fdaf',['class',23,'id',1,'index',2,'skuItem',3,'supplyId',4],[],e,s,gg)
_(oX,oBB)
lY.wxXCkey=1
lY.wxXCkey=3
_(oV,oX)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/sku-card/index.wxml'] = [$gwx103_XC_5, './yxgh-side-hustles/pages/index/components/sku-card/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/sku-card/index.wxml'] = $gwx103_XC_5( './yxgh-side-hustles/pages/index/components/sku-card/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/sku-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/sku-card/index.js";define("yxgh-side-hustles/pages/index/components/sku-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../adaptor/index.js"))&&e.__esModule?e:{default:e};function r(){return(r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)}function n(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,i,s,u,a=[],o=!0,l=!1;try{if(s=(r=r.call(e)).next,0===t){if(Object(r)!==r)return;o=!1}else for(;!(o=(n=s.call(r)).done)&&(a.push(n.value),a.length!==t);o=!0);}catch(e){l=!0,i=e}finally{try{if(!o&&null!=r.return&&(u=r.return(),Object(u)!==u))return}finally{if(l)throw i}}return a}}(e,t)||function(e,t){if(e){if("string"==typeof e)return i(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?i(e,t):void 0}}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function i(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}t.default.Component({properties:{supplyId:{type:Number,value:0},skuItem:{type:Object,value:{}},index:{type:Number,value:0},lxMcBid:{type:String,value:""},isEmbed:{type:Boolean,value:!1}},data:{processedSkuItem:{},rightArrowImg:t.default.Images.projects.marketing.sideHustles.right_arrow,skuDistanceImg:t.default.Images.projects.marketing.sideHustles.sku_card_distance},methods:{onCardClick:function(e){var r=this.properties,n=r.index,i=r.supplyId,s=this.properties.skuItem;"share-sku-btn"===e.target.id?(this.reportCardClick("分享"),this.triggerEvent("share",{supplyId:i,skuItem:s,index:n})):t.default.skuCardClicked({skuCardInstance:this,supplyId:i,index:n,skuItem:s,lxMcBid:this.properties.lxMcBid})},reportCardClick:function(e){void 0===e&&(e="-999");var r=this.properties||{},n=r.index,i=r.supplyId,s=r.skuItem,u=r.lxMcBid;u&&t.default.lxModule.click(u,{index_id:n,item_id:i,sku_id:s&&s.skuId,button_name:e})},processSkuItem:function(e){var i=n(t.default.fen2Yuan(e.salesPrice).split("."),2),s=i[0],u=i[1];this.setData({processedSkuItem:r({},e,{incomeAmountStr:e.incomeAmount&&e.incomeAmount>0?t.default.fen2Yuan(e.incomeAmount):"",salesPriceYuan:s,salesPriceFen:u})})}},observers:{skuItem:function(e){e&&e.skuId?this.processSkuItem(e):t.default.codeLog.error("side_hustles_sku_card","sku-card组件解析异常：入参Item不存在")}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/sku-card/index.js'});require("yxgh-side-hustles/pages/index/components/sku-card/index.js");$gwx103_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_6 || [];
function gz$gwx103_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'supply-card supply-mv '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'normal']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Fixed']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Normal']]])
Z([[6],[[7],[3,'supplyInfo']],[3,'supplyId']])
Z([[7],[3,'index']])
Z([[7],[3,'isSelected']])
Z([[6],[[7],[3,'supplyInfo']],[3,'sourceType']])
Z([[6],[[7],[3,'supplyInfo']],[3,'type']])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'aggregateActivitySupply']],[3,'activityImageUrl']])
Z([3,'activity-img'])
Z([3,'aspectFill'])
Z(z[7])
Z([3,'openExplainPopup'])
Z([3,'supply-explain'])
Z([3,'arrow'])
Z([[7],[3,'rightGrayArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_6=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_6_1()
var aDB=_mz(z,'view',['class',0,'data-position-type',1,'data-supply-id',1,'data-supply-index',2,'data-supply-is-selected',3,'data-supply-source-type',4,'data-supply-type',5],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,7,e,s,gg)){tEB.wxVkey=1
var eFB=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(tEB,eFB)
}
var bGB=_mz(z,'view',['bind:tap',11,'class',1],[],e,s,gg)
var oHB=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(bGB,oHB)
_(aDB,bGB)
tEB.wxXCkey=1
tEB.wxXCkey=3
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'] = [$gwx103_XC_6, './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'] = $gwx103_XC_6( './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.js";define("yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../adaptor/index.js")),t=require("../../../../types/index.js"),i=r(require("../../../../../../npm/dayjs/dayjs.min.js"));function r(e){return e&&e.__esModule?e:{default:e}}var a="YYYY-MM-DD";e.default.Component({properties:{supplyInfo:{type:Object,default:{}},isSelected:{type:Boolean,default:!1},index:{type:Number,default:-1}},data:{rightGrayArrow:e.default.Images.projects.marketing.sideHustles.right_gray_arrow,localEffectiveTimeDesc:"",localIncomeTag:"",ESupplyCardPositionType:t.ESupplyCardPositionType},methods:{onShareBtnClick:function(){var e=this.properties,t=e.supplyInfo,i=e.index;this.triggerEvent("share",{supplyInfo:t,index:i})},openExplainPopup:function(){var e=this.properties,t=e.supplyInfo,i=e.isSelected,r=e.index;this.triggerEvent("explain",{supplyInfo:t,isSelected:i,index:r})},onButtonTap:function(){var e=this.properties,t=e.supplyInfo,i=e.index;this.triggerEvent("share",{supplyInfo:t,index:i})}},observers:{supplyInfo:function(e){var t=(null==e?void 0:e.feedCard)||{},r=t.activityStartDate,n=t.activityEndDate,o=t.incomeRate,s=t.desc;this.setData({localEffectiveTimeDesc:r&&n?"有效期："+(0,i.default)(""+r).format(a)+" 至 "+(0,i.default)(""+n).format(a):"有效期：长期有效",localIncomeTag:o?"预估佣金率 "+o+"，"+s:s})}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.js'});require("yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.js");$gwx103_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_7 || [];
function gz$gwx103_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'supply-card supply-mv '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'normal']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Fixed']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Normal']]])
Z([[6],[[7],[3,'supplyInfo']],[3,'supplyId']])
Z([[7],[3,'index']])
Z([[7],[3,'isSelected']])
Z([[6],[[7],[3,'supplyInfo']],[3,'sourceType']])
Z([[6],[[7],[3,'supplyInfo']],[3,'type']])
Z([3,'onShareBtnClick'])
Z([3,'sku-banner-wrap'])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'skuSupply']],[3,'itemList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'sku-container'])
Z([3,'sku-detail'])
Z([3,'sku-img'])
Z([1,false])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'itemImageUrl']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'incomeAmount']],[1,0]])
Z([3,'sku-info'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'sku-price-wrap'])
Z([[6],[[7],[3,'item']],[3,'salesPrice']])
Z([[2,'&&'],[[7],[3,'showSkuOriginalPrice']],[[6],[[7],[3,'item']],[3,'originalPriceByFen']]])
Z([[2,'&&'],[[7],[3,'showSkuDiscount']],[[6],[[7],[3,'item']],[3,'discount']]])
Z([3,'info-header'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'tagList']],[3,'length']],[1,0]])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'tagList']])
Z(z[10])
Z([3,'tag-img'])
Z(z[15])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'openExplainPopup'])
Z([3,'supply-explain'])
Z([3,'arrow'])
Z([[7],[3,'rightGrayArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_7=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_7_1()
var oJB=_mz(z,'view',['class',0,'data-position-type',1,'data-supply-id',1,'data-supply-index',2,'data-supply-is-selected',3,'data-supply-source-type',4,'data-supply-type',5],[],e,s,gg)
var fKB=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_v()
_(oPB,aRB)
if(_oz(z,11,cOB,oNB,gg)){aRB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',12,cOB,oNB,gg)
var eTB=_n('view')
_rz(z,eTB,'class',13,cOB,oNB,gg)
var oVB=_mz(z,'image',['class',14,'lazyLoad',1,'mode',2,'src',3],[],cOB,oNB,gg)
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,18,cOB,oNB,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(tSB,eTB)
var xWB=_n('view')
_rz(z,xWB,'class',19,cOB,oNB,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,20,cOB,oNB,gg)){oXB.wxVkey=1
}
var fYB=_n('view')
_rz(z,fYB,'class',21,cOB,oNB,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,22,cOB,oNB,gg)){cZB.wxVkey=1
var o2B=_v()
_(cZB,o2B)
if(_oz(z,23,cOB,oNB,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,24,cOB,oNB,gg)){h1B.wxVkey=1
}
cZB.wxXCkey=1
h1B.wxXCkey=1
_(xWB,fYB)
oXB.wxXCkey=1
_(tSB,xWB)
_(aRB,tSB)
}
aRB.wxXCkey=1
aRB.wxXCkey=3
return oPB
}
cLB.wxXCkey=4
_2z(z,9,hMB,e,s,gg,cLB,'item','index','index')
_(oJB,fKB)
var c3B=_n('view')
_rz(z,c3B,'class',25,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,26,e,s,gg)){o4B.wxVkey=1
var l5B=_v()
_(o4B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'image',['class',29,'lazyLoad',1,'mode',2,'src',3],[],e8B,t7B,gg)
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=4
_2z(z,27,a6B,e,s,gg,l5B,'item','index','index')
}
var oBC=_mz(z,'view',['bind:tap',33,'class',1],[],e,s,gg)
var fCC=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(oBC,fCC)
_(c3B,oBC)
o4B.wxXCkey=1
o4B.wxXCkey=3
_(oJB,c3B)
_(r,oJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'] = [$gwx103_XC_7, './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'] = $gwx103_XC_7( './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.js";define("yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../constant.js"),t=s(require("../../../../adaptor/index.js")),i=require("../../../../types/index.js"),r=s(require("../../../../../../npm/dayjs/dayjs.min.js"));function s(e){return e&&e.__esModule?e:{default:e}}var a="YYYY-MM-DD",n=[e.ESupplySourceType.FOODS],o=[e.ESupplySourceType.GOODS];t.default.Component({properties:{supplyInfo:{type:Object,default:{}},isSelected:{type:Boolean,default:!1},index:{type:Number,default:-1}},data:{rightGrayArrow:t.default.Images.projects.marketing.sideHustles.right_gray_arrow,shopConsumption:t.default.Images.projects.marketing.sideHustles.shop_consumption,localEffectiveTimeDesc:"",localIncomeTag:"",ESupplyCardPositionType:i.ESupplyCardPositionType},methods:{onShareBtnClick:function(){var e=this.properties,t=e.supplyInfo,i=e.index;this.triggerEvent("share",{supplyInfo:t,index:i})},openExplainPopup:function(){var e=this.properties,t=e.supplyInfo,i=e.isSelected,r=e.index;this.triggerEvent("explain",{supplyInfo:t,isSelected:i,index:r})}},observers:{supplyInfo:function(e){var t=e,i=(null==t?void 0:t.feedCard)||{},s=i.activityStartDate,p=i.activityEndDate,u=i.incomeRate,l=i.desc,d=t.sourceType;this.setData({localEffectiveTimeDesc:s&&p?"有效期："+(0,r.default)(""+s).format(a)+" 至 "+(0,r.default)(""+p).format(a):"有效期：长期有效",localIncomeTag:u?"预估佣金率 "+u+"，"+l:l,showSkuDiscount:n.includes(d),showSkuOriginalPrice:o.includes(d)})}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.js'});require("yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.js");$gwx103_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_8 || [];
function gz$gwx103_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supply-card-list-container'])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]]])
Z([3,'分销标题'])
Z([3,'introduction'])
Z([3,'aspectFit'])
Z([[7],[3,'introductionSelectedActivity']])
Z([3,'openExplainPopup'])
Z([3,'onSelectedSupplyShare'])
Z([1,0])
Z([1,true])
Z([[7],[3,'selectedSupply']])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'SINGLE']]]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[7],[3,'introductionSelectedSku']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,''])
Z([[6],[[7],[3,'selectedSupply']],[3,'skuSupply']])
Z([[6],[[7],[3,'selectedSupply']],[3,'supplyId']])
Z([[2,'>'],[[6],[[7],[3,'supplyList']],[3,'length']],[1,0]])
Z(z[2])
Z([3,'introduction-copywriting'])
Z(z[4])
Z([[7],[3,'introductionCopywriting']])
Z([[7],[3,'supplyList']])
Z([3,'supplyId'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]])
Z(z[6])
Z([3,'onShareBtnClick'])
Z([[7],[3,'index']])
Z([1,false])
Z([[7],[3,'item']])
Z(z[6])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_8=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_8_1()
var hEC=_n('view')
_rz(z,hEC,'class',0,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,1,e,s,gg)){oFC.wxVkey=1
var oHC=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oFC,oHC)
var lIC=_mz(z,'ffaf',['bind:explain',6,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],e,s,gg)
_(oFC,lIC)
}
else if(_oz(z,11,e,s,gg)){oFC.wxVkey=2
var aJC=_mz(z,'image',['alt',12,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oFC,aJC)
var tKC=_mz(z,'bbea',['bind:share',16,'index',1,'isEmbed',2,'lxMcBid',3,'skuItem',4,'supplyId',5],[],e,s,gg)
_(oFC,tKC)
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,22,e,s,gg)){cGC.wxVkey=1
var eLC=_mz(z,'image',['alt',23,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cGC,eLC)
var bMC=_v()
_(cGC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,29,oPC,xOC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'ffaf',['bind:explain',30,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],oPC,xOC,gg)
_(hSC,oTC)
}
else{hSC.wxVkey=2
var cUC=_mz(z,'dcdj',['bind:explain',35,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],oPC,xOC,gg)
_(hSC,cUC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
hSC.wxXCkey=3
return fQC
}
bMC.wxXCkey=4
_2z(z,27,oNC,e,s,gg,bMC,'item','index','supplyId')
}
oFC.wxXCkey=1
oFC.wxXCkey=3
oFC.wxXCkey=3
cGC.wxXCkey=1
cGC.wxXCkey=3
_(r,hEC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = [$gwx103_XC_8, './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = $gwx103_XC_8( './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/supply-card-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/supply-card-list/index.js";define("yxgh-side-hustles/pages/index/components/supply-card-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../adaptor/index.js"))&&e.__esModule?e:{default:e},i=require("../../constant.js"),p=require("../../types/index.js"),u=-999;t.default.Component({properties:{supplyList:{type:Array,default:[]},selectedSupply:{type:Object,default:{}},ch:{type:Number,default:-1}},data:{introductionCopywriting:t.default.Images.projects.marketing.sideHustles.introduction_copywriting,introductionSelectedActivity:t.default.Images.projects.marketing.sideHustles.introduction_selected_activity,introductionSelectedSku:t.default.Images.projects.marketing.sideHustles.introduction_selected_sku,ESupplyOrganizeType:i.ESupplyOrganizeType},methods:{onShareBtnClick:function(e){var l=e.detail||{},s=l.supplyInfo,d=l.index,o=s||{},r=o.supplyId,n=o.type,y=o.sourceType;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_SHARE_BTN_MC_BID,{business_type:y,item_id:r,item_type:n,module_index_id:d,page_from:this.properties.ch,module_type:p.ESupplyCardPositionType.Normal,sku_id:u}),n===i.ESupplyOrganizeType.SINGLE?this.triggerEvent("shareclicktonavigate",{supplyInfo:s}):this.triggerEvent("shareclick",{supplyInfo:s})},openExplainPopup:function(e){var u=e.detail||{},l=u.supplyInfo,s=u.isSelected,d=u.index,o=l||{},r=o.supplyId,n=o.type,y=o.sourceType,a=o.feedCard;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_RULE_EXPLAIN_MC_BID,{business_type:y,item_id:r,item_type:n,module_index_id:d,module_type:s?p.ESupplyCardPositionType.Fixed:p.ESupplyCardPositionType.Normal});var _=(null==a?void 0:a.note)||"";_&&this.triggerEvent("showexplain",{explain:_})},onSelectedSupplyShare:function(){var e=this.properties.selectedSupply;if(e&&e.type){var l=e||{},s=l.supplyId,d=l.type,o=l.sourceType,r=l.skuSupply,n=d===i.ESupplyOrganizeType.SINGLE?null==r?void 0:r.skuId:u;t.default.lxModule.click(i.LX_CONFIG.INDEX.SUPPLY_CARD_SHARE_BTN_MC_BID,{business_type:o,item_id:s,item_type:d,module_index_id:0,page_from:this.properties.ch,module_type:p.ESupplyCardPositionType.Fixed,sku_id:n||u}),this.triggerEvent("shareclick",{supplyInfo:e})}}},observers:{selectedSupply:function(e){var l=e||{},s=l.supplyId,d=l.type,o=l.sourceType,r=l.skuSupply;if(s&&d&&o){var n=d===i.ESupplyOrganizeType.SINGLE?null==r?void 0:r.skuId:u;t.default.lxModule.view(i.LX_CONFIG.INDEX.SUPPLY_CARD_MV_BID,{business_type:o,item_id:s,item_type:d,module_index_id:0,module_type:p.ESupplyCardPositionType.Fixed,sku_id:n||u})}}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/supply-card-list/index.js'});require("yxgh-side-hustles/pages/index/components/supply-card-list/index.js");$gwx103_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_9 || [];
function gz$gwx103_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isErrorOccurs']])
Z([3,'onRefresh'])
Z([3,'side-hustles-container'])
Z([3,'banner'])
Z([3,'背景图'])
Z([3,'bg'])
Z([3,'aspectFill'])
Z([[7],[3,'imgBanner']])
Z([3,'onClickBackBtn'])
Z([3,'left-white-arrow-wrap'])
Z([a,[3,'top: '],[[7],[3,'statusBarHeight']],[3,'rpx; height: '],[[7],[3,'navBarHeight']],[3,'rpx;']])
Z([3,'返回按钮'])
Z([3,'left-white-arrow'])
Z(z[6])
Z([[7],[3,'leftWhiteArrow']])
Z([3,'content'])
Z([3,'shareIfSigned'])
Z([3,'navigateIfSigned'])
Z([3,'openExplainPopup'])
Z([[7],[3,'selectedSupply']])
Z([[7],[3,'supplyList']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'supplyList']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'selectedSupply']],[3,'supplyId']]]])
Z([3,'no-supply'])
Z([3,'no-supply-img'])
Z(z[6])
Z([[7],[3,'empty']])
Z([[7],[3,'isPageReady']])
Z(z[26])
Z([[7],[3,'showExplainPopup']])
Z([1,true])
Z([3,'rule-explain'])
Z([3,'rules-text'])
Z(z[29])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_9=true;
var x=['./yxgh-side-hustles/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_9_1()
var aXC=_n('view')
var tYC=_v()
_(aXC,tYC)
if(_oz(z,0,e,s,gg)){tYC.wxVkey=1
var eZC=_n('dggb')
_rz(z,eZC,'bindaction',1,e,s,gg)
_(tYC,eZC)
}
else{tYC.wxVkey=2
var b1C=_n('view')
_rz(z,b1C,'class',2,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',3,e,s,gg)
var x3C=_mz(z,'image',['alt',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o2C,x3C)
var o4C=_mz(z,'view',['bind:tap',8,'class',1,'style',2],[],e,s,gg)
var f5C=_mz(z,'image',['alt',11,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o4C,f5C)
_(o2C,o4C)
_(b1C,o2C)
var c6C=_n('view')
_rz(z,c6C,'class',15,e,s,gg)
var c9C=_mz(z,'deij',['bind:shareclick',16,'bind:shareclicktonavigate',1,'bind:showexplain',2,'selectedSupply',3,'supplyList',4],[],e,s,gg)
_(c6C,c9C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,21,e,s,gg)){h7C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',22,e,s,gg)
var aBD=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(o0C,aBD)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,26,e,s,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
_(h7C,o0C)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,27,e,s,gg)){o8C.wxVkey=1
}
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
_(b1C,c6C)
_(tYC,b1C)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
tYC.wxXCkey=3
_(r,aXC)
var lWC=_v()
_(r,lWC)
if(_oz(z,28,e,s,gg)){lWC.wxVkey=1
var tCD=_mz(z,'view',['catchtouchmove',29,'class',1],[],e,s,gg)
var eDD=_mz(z,'scroll-view',['class',31,'scrollY',1],[],e,s,gg)
_(tCD,eDD)
_(lWC,tCD)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/index.wxml'] = [$gwx103_XC_9, './yxgh-side-hustles/pages/index/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/index.wxml'] = $gwx103_XC_9( './yxgh-side-hustles/pages/index/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/index.js";define("yxgh-side-hustles/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=o(require("adaptor/index.js")),r=o(require("adaptor/bussiness/api/index.js")),n=require("./constant.js");function o(e){return e&&e.__esModule?e:{default:e}}function i(){i=function(){return t};var t={},r=Object.prototype,n=r.hasOwnProperty,o=Object.defineProperty||function(e,t,r){e[t]=r.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",s=a.asyncIterator||"@@asyncIterator",c=a.toStringTag||"@@toStringTag";function l(e,t,r){return Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{l({},"")}catch(e){l=function(e,t,r){return e[t]=r}}function f(e,t,r,n){var i=t&&t.prototype instanceof d?t:d,a=Object.create(i.prototype),u=new O(n||[]);return o(a,"_invoke",{value:S(e,r,u)}),a}function p(e,t,r){try{return{type:"normal",arg:e.call(t,r)}}catch(e){return{type:"throw",arg:e}}}t.wrap=f;var h={};function d(){}function v(){}function y(){}var g={};l(g,u,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(k([])));w&&w!==r&&n.call(w,u)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function _(e){["next","throw","return"].forEach((function(t){l(e,t,(function(e){return this._invoke(t,e)}))}))}function I(t,r){function i(o,a,u,s){var c=p(t[o],t,a);if("throw"!==c.type){var l=c.arg,f=l.value;return f&&"object"==e(f)&&n.call(f,"__await")?r.resolve(f.__await).then((function(e){i("next",e,u,s)}),(function(e){i("throw",e,u,s)})):r.resolve(f).then((function(e){l.value=e,u(l)}),(function(e){return i("throw",e,u,s)}))}s(c.arg)}var a;o(this,"_invoke",{value:function(e,t){function n(){return new r((function(r,n){i(e,t,r,n)}))}return a=a?a.then(n,n):n()}})}function S(e,t,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var u=L(a,r);if(u){if(u===h)continue;return u}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var s=p(e,t,r);if("normal"===s.type){if(n=r.done?"completed":"suspendedYield",s.arg===h)continue;return{value:s.arg,done:r.done}}"throw"===s.type&&(n="completed",r.method="throw",r.arg=s.arg)}}}function L(e,t){var r=t.method,n=e.iterator[r];if(void 0===n)return t.delegate=null,"throw"===r&&e.iterator.return&&(t.method="return",t.arg=void 0,L(e,t),"throw"===t.method)||"return"!==r&&(t.method="throw",t.arg=new TypeError("The iterator does not provide a '"+r+"' method")),h;var o=p(n,e.iterator,t.arg);if("throw"===o.type)return t.method="throw",t.arg=o.arg,t.delegate=null,h;var i=o.arg;return i?i.done?(t[e.resultName]=i.value,t.next=e.nextLoc,"return"!==t.method&&(t.method="next",t.arg=void 0),t.delegate=null,h):i:(t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,h)}function E(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function b(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function O(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(E,this),this.reset(!0)}function k(e){if(e){var t=e[u];if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var r=-1,o=function t(){for(;++r<e.length;)if(n.call(e,r))return t.value=e[r],t.done=!1,t;return t.value=void 0,t.done=!0,t};return o.next=o}}return{next:P}}function P(){return{value:void 0,done:!0}}return v.prototype=y,o(x,"constructor",{value:y,configurable:!0}),o(y,"constructor",{value:v,configurable:!0}),v.displayName=l(y,c,"GeneratorFunction"),t.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===v||"GeneratorFunction"===(t.displayName||t.name))},t.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,y):(e.__proto__=y,l(e,c,"GeneratorFunction")),e.prototype=Object.create(x),e},t.awrap=function(e){return{__await:e}},_(I.prototype),l(I.prototype,s,(function(){return this})),t.AsyncIterator=I,t.async=function(e,r,n,o,i){void 0===i&&(i=Promise);var a=new I(f(e,r,n,o),i);return t.isGeneratorFunction(r)?a:a.next().then((function(e){return e.done?e.value:a.next()}))},_(x),l(x,c,"Generator"),l(x,u,(function(){return this})),l(x,"toString",(function(){return"[object Generator]"})),t.keys=function(e){var t=Object(e),r=[];for(var n in t)r.push(n);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},t.values=k,O.prototype={constructor:O,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(b),!e)for(var t in this)"t"===t.charAt(0)&&n.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=void 0)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var t=this;function r(r,n){return a.type="throw",a.arg=e,t.next=r,n&&(t.method="next",t.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var u=n.call(i,"catchLoc"),s=n.call(i,"finallyLoc");if(u&&s){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(e,t){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===e||"continue"===e)&&i.tryLoc<=t&&t<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=e,a.arg=t,i?(this.method="next",this.next=i.finallyLoc,h):this.complete(a)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),h},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.finallyLoc===e)return this.complete(r.completion,r.afterLoc),b(r),h}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.tryLoc===e){var n=r.completion;if("throw"===n.type){var o=n.arg;b(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,t,r){return this.delegate={iterator:k(e),resultName:t,nextLoc:r},"next"===this.method&&(this.arg=void 0),h}},t}function a(e,t,r,n,o,i,a){try{var u=e[i](a),s=u.value}catch(e){return void r(e)}u.done?t(s):Promise.resolve(s).then(n,o)}function u(e){return function(){var t=this,r=arguments;return new Promise((function(n,o){var i=e.apply(t,r);function u(e){a(i,n,o,u,s,"next",e)}function s(e){a(i,n,o,u,s,"throw",e)}u(void 0)}))}}var s="sideHustles_index";t.default.Page({observer:null,_isFirstShow:!0,_viewReportedRecord:{},_shareGhId:"",_selectedSupplyId:"",_selectedSupplyType:"",_selectedSupplySkuId:"",_selectedSupplySpuId:"",_selectedSupplyPoiId:"",data:{navBarHeight:t.default.UIUtils.getNavBarHeightForRpx(),statusBarHeight:t.default.UIUtils.getStatusBarHeightForRpx(),imgBanner:t.default.Images.projects.marketing.sideHustles.index_banner,leftWhiteArrow:t.default.Images.projects.marketing.sideHustles.left_white_arrow,rightGrayArrow:t.default.Images.projects.marketing.sideHustles.right_gray_arrow,empty:t.default.Images.projects.marketing.sideHustles.empty,hasIncome:!1,incomeInfo:{},supplyList:[],selectedSupply:{},ruleDesc:"",showExplainPopup:!1,promotionExplain:"",ESupplyOrganizeType:n.ESupplyOrganizeType,isAgreementSigned:!1,isAgreementSignQueried:!1,ch:0,isErrorOccurs:!1,isPageReady:!1,bidForBriefTipsDisplayed:n.LX_CONFIG.INDEX.INCOME_BRIEF_QUESTION_MARK_MC_BID},onLoad:function(e){t.default.onLoad(this,e)},onPullDownRefresh:function(){var e=this;return u(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.init(),t.next=3,wx.stopPullDownRefresh();case 3:case"end":return t.stop()}}),t)})))()},onShow:function(){t.default.lxModule.pv(n.LX_CONFIG.INDEX.CID,{custom:{page_from:this.data.ch}}),t.default.onShow(this)},onHide:function(){this._isFirstShow=!1},onRefresh:function(){this.init()},onUnload:function(){t.default.onUnload(this),this.disconnectWatcher()},init:function(){this.handleSupplyList()},handleTotalIncome:function(){var e=this;r.default.getTotalIncome().then((function(r){t.default.lxModule.view(n.LX_CONFIG.INDEX.INCOME_MODULE_MV_BID),e.setData({hasIncome:!0,incomeInfo:r})})).catch((function(r){t.default.codeLog.error(s,"totalIncome 接口请求异常 err:', "+JSON.stringify(r)),e.setData({hasIncome:!1})}))},handleSupplyList:function(){var e=this,n={shareGhId:this._shareGhId||"",supplyId:this._selectedSupplyId||"",type:this._selectedSupplyType||"",skuId:this._selectedSupplySkuId||"",spuId:this._selectedSupplySpuId||"",poiId:this._selectedSupplyPoiId||""};r.default.getSupplyList(n).then((function(t){var r=t.ruleDesc,n=t.supplyList,o=t.selectedSupply;if(!n||!Array.isArray(n))throw Error("supplyList 数据未返回或格式错误");e.setData({supplyList:n,selectedSupply:o||{},isPageReady:!0,isErrorOccurs:!1,ruleDesc:r},(function(){e.setupWatcher()})),e.changeNavBarColor()})).catch((function(r){t.default.codeLog.error(s,"supplyList 接口请求异常 err:', "+JSON.stringify(r)),"token:expired"!==r.message?(e.setData({isErrorOccurs:!0,isPageReady:!1}),e.changeNavBarColor()):e.setData({isErrorOccurs:!1,isPageReady:!1})}))},changeNavBarColor:function(){wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:this.data.isErrorOccurs?"#000000":"#ffffff",animation:{duration:100,timingFunc:"linear"}})},handleAgreementSigned:function(){var e=this;r.default.getAgreementSigned().then((function(t){var r=(null==t?void 0:t.signed)||e.data.isAgreementSigned;e.setData({isAgreementSigned:r,isAgreementSignQueried:!0})})).catch((function(e){t.default.codeLog.error(s,"queryAgreementSigned 接口请求失败 err:', "+JSON.stringify(e))}))},setupWatcher:function(){var e=this;this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport().observe(".side-hustles-container >>> .supply-mv.normal",(function(r){var o=r;if(o.intersectionRatio>0){var i=o.dataset||{},a=i.supplyType,u=i.supplySourceType,s=i.supplyId,c=i.supplyIndex,l=i.positionType;e._viewReportedRecord[s]||(t.default.lxModule.view(n.LX_CONFIG.INDEX.SUPPLY_CARD_MV_BID,{business_type:u,item_id:s,item_type:a,module_index_id:c,module_type:l,sku_id:-999}),e._viewReportedRecord[s]=!0)}}))},disconnectWatcher:function(){this.observer&&this.observer.disconnect()},onClickBackBtn:function(){return u(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(getCurrentPages().length>1)){e.next=6;break}return e.next=4,wx.navigateBack();case 4:e.next=7;break;case 6:t.default.jumpHome();case 7:case"end":return e.stop()}}),e)})))()},openExplainPopup:function(e){var t=(e.detail||{}).explain;this.setData({showExplainPopup:!0,promotionExplain:t})},closeExplainPopup:function(){this.setData({showExplainPopup:!1})},shareIfSigned:function(e){var r=this;return u(i().mark((function n(){var o,a,u;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,t.default.preCheckBeforeShare(r);case 2:if(o=n.sent,t.default.codeLog.info(s,"签约状态检查："+(o?"通过":"未通过")),o){n.next=6;break}return n.abrupt("return");case 6:a=e.detail||{},u=a.supplyInfo,t.default.shareSupply(r,u);case 8:case"end":return n.stop()}}),n)})))()},navigateIfSigned:function(e){var r=this;return u(i().mark((function n(){var o,a,u;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,t.default.preCheckBeforeShare(r);case 2:if(o=n.sent,t.default.codeLog.info(s,"签约状态检查："+(o?"通过":"未通过")),o){n.next=6;break}return n.abrupt("return");case 6:return a=e.detail||{},u=a.supplyInfo,n.next=9,t.default.navigateToSkuList(r,u);case 9:case"end":return n.stop()}}),n)})))()},onShareAppMessage:function(e){var r=new Promise((function(e,t){setTimeout(t,3e3,new Error("请求超时"))})),n=t.default.onShareAppMessage(this,e,this._shareGhId);return{title:"",path:"",imageUrl:"",promise:new Promise((function(e,o){wx.showLoading({title:""}),Promise.race([n,r]).then((function(r){var n=r||{},o=n.title,i=n.path,a=n.imageUrl;e({title:o,path:i,imageUrl:a}),t.default.codeLog.info(s,"分销首页分享接口请求成功"),wx.hideLoading()})).catch((function(e){t.default.codeLog.info(s,"分销首页分享接口超时："+e.message),o(e),wx.hideLoading(),wx.showToast({title:"分享人数过多，请稍后再试",icon:"none",duration:2e3})}))}))}}});
},{isPage:true,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/index.js'});require("yxgh-side-hustles/pages/index/index.js");$gwx103_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_10 || [];
function gz$gwx103_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-list-container'])
Z([[7],[3,'isErrorOccurs']])
Z([3,'onRefresh'])
Z([[7],[3,'bannerImg']])
Z([3,'banner'])
Z(z[4])
Z([3,'widthFix'])
Z(z[3])
Z([[7],[3,'shouldShowFilters']])
Z([3,'filter-list'])
Z(z[9])
Z([[2,'&&'],[[7],[3,'districts']],[[6],[[7],[3,'districts']],[3,'length']]])
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'districts']])
Z([[2,'==='],[1,'area'],[[7],[3,'currentFilterId']]])
Z([3,'area'])
Z([3,'全城'])
Z([[2,'&&'],[[7],[3,'categories']],[[6],[[7],[3,'categories']],[3,'length']]])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[7],[3,'categories']])
Z([[2,'==='],[1,'category'],[[7],[3,'currentFilterId']]])
Z([3,'category'])
Z([3,'美食'])
Z([[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]])
Z([3,'onCardClick'])
Z([3,'content-wrap'])
Z([[7],[3,'itemList']])
Z([[7],[3,'supplyId']])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[7],[3,'isFullyLoaded']],[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]]])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[7],[3,'imgNoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_10=true;
var x=['./yxgh-side-hustles/pages/index/skuList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_10_1()
var oFD=_n('view')
_rz(z,oFD,'class',0,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
var oHD=_n('dggb')
_rz(z,oHD,'bindaction',2,e,s,gg)
_(xGD,oHD)
}
else{xGD.wxVkey=2
var fID=_v()
_(xGD,fID)
if(_oz(z,3,e,s,gg)){fID.wxVkey=1
var oLD=_mz(z,'image',['alt',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(fID,oLD)
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,8,e,s,gg)){cJD.wxVkey=1
var cMD=_mz(z,'view',['class',9,'id',1],[],e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,11,e,s,gg)){oND.wxVkey=1
var aPD=_mz(z,'icfh',['bind:change',12,'bind:close',1,'bind:focused',2,'districtData',3,'isActivated',4,'name',5,'placeholder',6],[],e,s,gg)
_(oND,aPD)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,19,e,s,gg)){lOD.wxVkey=1
var tQD=_mz(z,'eegd',['bind:change',20,'bind:close',1,'bind:focused',2,'categoryData',3,'isActivated',4,'name',5,'placeholder',6],[],e,s,gg)
_(lOD,tQD)
}
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
_(cJD,cMD)
}
var hKD=_v()
_(xGD,hKD)
if(_oz(z,27,e,s,gg)){hKD.wxVkey=1
var oTD=_mz(z,'dadh',['bind:onCardClick',28,'customClass',1,'itemList',2,'supplyId',3],[],e,s,gg)
_(hKD,oTD)
var eRD=_v()
_(hKD,eRD)
if(_oz(z,32,e,s,gg)){eRD.wxVkey=1
}
var bSD=_v()
_(hKD,bSD)
if(_oz(z,33,e,s,gg)){bSD.wxVkey=1
}
eRD.wxXCkey=1
bSD.wxXCkey=1
}
else if(_oz(z,34,e,s,gg)){hKD.wxVkey=2
var xUD=_mz(z,'image',['class',35,'mode',1,'src',2],[],e,s,gg)
_(hKD,xUD)
}
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
hKD.wxXCkey=3
}
xGD.wxXCkey=1
xGD.wxXCkey=3
xGD.wxXCkey=3
_(r,oFD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/skuList.wxml'] = [$gwx103_XC_10, './yxgh-side-hustles/pages/index/skuList.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/skuList.wxml'] = $gwx103_XC_10( './yxgh-side-hustles/pages/index/skuList.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/skuList";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/skuList.js";define("yxgh-side-hustles/pages/index/skuList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=a(require("adaptor/index.js")),r=a(require("adaptor/bussiness/api/index.js")),n=require("./constant.js");function a(t){return t&&t.__esModule?t:{default:t}}function o(){return(o=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t}).apply(this,arguments)}function i(){i=function(){return e};var e={},r=Object.prototype,n=r.hasOwnProperty,a=Object.defineProperty||function(t,e,r){t[e]=r.value},o="function"==typeof Symbol?Symbol:{},s=o.iterator||"@@iterator",u=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function h(t,e,r,n){var o=e&&e.prototype instanceof p?e:p,i=Object.create(o.prototype),s=new S(n||[]);return a(i,"_invoke",{value:I(t,r,s)}),i}function f(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var d={};function p(){}function g(){}function v(){}var y={};l(y,s,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(_([])));w&&w!==r&&n.call(w,s)&&(y=w);var x=v.prototype=p.prototype=Object.create(y);function L(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function b(e,r){function o(a,i,s,u){var c=f(e[a],e,i);if("throw"!==c.type){var l=c.arg,h=l.value;return h&&"object"==t(h)&&n.call(h,"__await")?r.resolve(h.__await).then((function(t){o("next",t,s,u)}),(function(t){o("throw",t,s,u)})):r.resolve(h).then((function(t){l.value=t,s(l)}),(function(t){return o("throw",t,s,u)}))}u(c.arg)}var i;a(this,"_invoke",{value:function(t,e){function n(){return new r((function(r,n){o(t,e,r,n)}))}return i=i?i.then(n,n):n()}})}function I(t,e,r){var n="suspendedStart";return function(a,o){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===a)throw o;return{value:void 0,done:!0}}for(r.method=a,r.arg=o;;){var i=r.delegate;if(i){var s=E(i,r);if(s){if(s===d)continue;return s}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=f(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===d)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function E(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,E(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),d;var a=f(n,t.iterator,e.arg);if("throw"===a.type)return e.method="throw",e.arg=a.arg,e.delegate=null,d;var o=a.arg;return o?o.done?(e[t.resultName]=o.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,d):o:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,d)}function P(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function k(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function S(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(P,this),this.reset(!0)}function _(t){if(t){var e=t[s];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var r=-1,a=function e(){for(;++r<t.length;)if(n.call(t,r))return e.value=t[r],e.done=!1,e;return e.value=void 0,e.done=!0,e};return a.next=a}}return{next:O}}function O(){return{value:void 0,done:!0}}return g.prototype=v,a(x,"constructor",{value:v,configurable:!0}),a(v,"constructor",{value:g,configurable:!0}),g.displayName=l(v,c,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,v):(t.__proto__=v,l(t,c,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),l(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,a,o){void 0===o&&(o=Promise);var i=new b(h(t,r,n,a),o);return e.isGeneratorFunction(r)?i:i.next().then((function(t){return t.done?t.value:i.next()}))},L(x),l(x,c,"Generator"),l(x,s,(function(){return this})),l(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=_,S.prototype={constructor:S,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(k),!t)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var a=this.tryEntries.length-1;a>=0;--a){var o=this.tryEntries[a],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var s=n.call(o,"catchLoc"),u=n.call(o,"finallyLoc");if(s&&u){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(s){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var a=this.tryEntries[r];if(a.tryLoc<=this.prev&&n.call(a,"finallyLoc")&&this.prev<a.finallyLoc){var o=a;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=e&&e<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=e,o?(this.method="next",this.next=o.finallyLoc,d):this.complete(i)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),d},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),k(r),d}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var a=n.arg;k(r)}return a}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:_(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),d}},e}function s(t,e,r,n,a,o,i){try{var s=t[o](i),u=s.value}catch(t){return void r(t)}s.done?e(u):Promise.resolve(u).then(n,a)}function u(t){return function(){var e=this,r=arguments;return new Promise((function(n,a){var o=t.apply(e,r);function i(t){s(o,n,a,i,u,"next",t)}function u(t){s(o,n,a,i,u,"throw",t)}i(void 0)}))}}var c="sideHustles_skuList";e.default.Page({data:{supplyId:"",ch:0,shareGhId:"",isErrorOccurs:!1,currentPage:0,pageExtraParam:"",isLoading:!1,isFullyLoaded:!1,shouldShowFilters:!1,currentFilterId:"",pageInfo:{},districts:[],categories:[],itemList:[],bannerImg:"",imgNoData:e.default.Images.projects.marketing.sideHustles.sku_list_no_data},onLoad:function(t){var e=this;return u(i().mark((function r(){var n,a,o,s;return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=(n=t||{}).supplyId,o=n.ch,s=n.shareGhId,e.setData({supplyId:a||"",ch:+(o||0),shareGhId:s||""}),r.next=4,wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});case 4:return r.next=6,e.init();case 6:case"end":return r.stop()}}),r)})))()},onShow:function(){e.default.lxModule.pv(n.LX_CONFIG.SKU_LIST.CID,{custom:{item_id:this.data.supplyId}})},onReachBottom:function(){var t=this;return u(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getNextPage();case 2:case"end":return e.stop()}}),e)})))()},onRefresh:function(){var t=this;return u(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.init();case 2:case"end":return e.stop()}}),e)})))()},computeParams:function(t){var e=t.currentPage,r=this.data,n=r.supplyId,a=r.shareGhId,o=r.pageInfo||{};return{supplyId:n,currentPage:e,pageExtraParam:r.pageExtraParam||"",categoryIds:o.categoryId||"",districtId:o.districtId||"",bizAreaId:o.areaId||"",shareGhId:a||""}},getSkuList:function(){var t=this;return u(i().mark((function n(){var a,o,s,u,l;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,a=t.computeParams({currentPage:0}),n.next=4,r.default.getSkuList(a);case 4:if(o=n.sent,s=o.itemList,u=o.nextPage,l=o.pageExtraParam,Array.isArray(s)){n.next=10;break}throw new Error("skuList数据类型异常");case 10:t.setData({itemList:s,currentPage:0,isLoading:!1,isFullyLoaded:!u,pageExtraParam:l||""}),n.next=18;break;case 13:throw n.prev=13,n.t0=n.catch(0),t.setData({isLoading:!1}),e.default.codeLog.error(c,"商品列表接口异常："+n.t0.message),n.t0;case 18:case"end":return n.stop()}}),n,null,[[0,13]])})))()},getSkuListExtraInfo:function(){var t=this;return u(i().mark((function n(){var a,o,s,u,l,h,f;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return a=t.data,o=a.supplyId,s=a.shareGhId,n.prev=1,n.next=4,r.default.getSkuListExtraInfo({supplyId:o,shareGhId:s});case 4:if(u=n.sent,l=u.districts,h=u.categories,f=u.bannerUrl,Array.isArray(l)&&Array.isArray(h)){n.next=10;break}throw new Error("skuListExtraInfo数据类型异常");case 10:t.setData({districts:l,categories:h,bannerImg:f||e.default.Images.projects.marketing.sideHustles.sku_list_banner,shouldShowFilters:l.length>0||h.length>0}),n.next=16;break;case 13:n.prev=13,n.t0=n.catch(1),e.default.codeLog.error(c,"供给额外信息接口异常："+n.t0.message);case 16:case"end":return n.stop()}}),n,null,[[1,13]])})))()},init:function(){var t=this;if(!this.data.isLoading)return this.setData({isLoading:!0,pageExtraParam:""}),Promise.all([this.getSkuList(),this.getSkuListExtraInfo()]).then((function(){t.setData({isErrorOccurs:!1})})).catch((function(){t.setData({isErrorOccurs:!0})}))},getNextPage:function(){var t=this;return u(i().mark((function n(){var a,o,s,u,l,h;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!t.data.isLoading){n.next=2;break}return n.abrupt("return");case 2:if(!t.data.isFullyLoaded){n.next=4;break}return n.abrupt("return");case 4:return t.setData({isLoading:!0}),a=t.data.currentPage,n.prev=6,o=t.computeParams({currentPage:a+1}),n.next=10,r.default.getSkuList(o);case 10:if(s=n.sent,u=s.itemList,l=s.nextPage,h=s.pageExtraParam,Array.isArray(u)){n.next=16;break}throw new Error("skuList数据类型异常");case 16:t.setData({itemList:t.data.itemList.concat(u),currentPage:a+1,isFullyLoaded:!l,isLoading:!1,pageExtraParam:h}),n.next=23;break;case 19:n.prev=19,n.t0=n.catch(6),t.setData({isLoading:!1}),e.default.codeLog.error(c,"商品列表接口异常："+n.t0.message);case 23:case"end":return n.stop()}}),n,null,[[6,19]])})))()},handleClose:function(){this.setData({currentFilterId:""})},handleFocused:function(t){var r=t.detail.filterId,n=this,a=wx.createSelectorQuery();a.select("#filter-list").boundingClientRect((function(t){t.top>0?wx.pageScrollTo({selector:"#filter-list",duration:0,success:function(){n.setData({currentFilterId:r})},fail:function(){e.default.codeLog.error(c,"列表自动滚动失败")}}):n.setData({currentFilterId:r})})),a.exec()},handleChange:function(t){var r=this,n=o({},this.data.pageInfo||{},t.detail||{});e.default.codeLog.info(c,"#筛选器数据更新，页面筛选参数为"+JSON.stringify(n)),this.setData({currentFilterId:"",pageInfo:n,pageExtraParam:""},(function(){r.getSkuList().catch((function(){wx.showToast({title:"网络异常，请稍后再试",icon:"none",duration:2e3})}))}))},onShareAppMessage:function(t){var r=new Promise((function(t,e){setTimeout(e,3e3,new Error("请求超时"))})),n=e.default.onShareAppMessage(this,t,this.data.shareGhId);return{title:"",path:"",imageUrl:"",promise:new Promise((function(t,a){wx.showLoading({title:""}),Promise.race([n,r]).then((function(r){var n=r||{},a=n.title,o=n.path,i=n.imageUrl;t({title:a,path:o,imageUrl:i}),e.default.codeLog.info(c,"分销首页分享接口请求成功"),wx.hideLoading()})).catch((function(t){e.default.codeLog.info(c,"分销首页分享接口超时："+t.message),a(t),wx.hideLoading(),wx.showToast({title:"分享人数过多，请稍后再试",icon:"none",duration:2e3})}))}))}}});
},{isPage:true,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/skuList.js'});require("yxgh-side-hustles/pages/index/skuList.js");$gwx103_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_11 || [];
function gz$gwx103_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'itemList']])
Z([3,'index'])
Z([3,'onCardClick'])
Z([[7],[3,'index']])
Z([[7],[3,'bidForSkuItemClicked']])
Z([[7],[3,'item']])
Z([[7],[3,'supplyId']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_11=true;
var x=['./yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_11_1()
var fWD=_v()
_(r,fWD)
var cXD=function(oZD,hYD,c1D,gg){
var l3D=_mz(z,'bbea',['bind:share',2,'index',1,'lxMcBid',2,'skuItem',3,'supplyId',4],[],oZD,hYD,gg)
_(c1D,l3D)
return c1D
}
fWD.wxXCkey=4
_2z(z,0,cXD,e,s,gg,fWD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = [$gwx103_XC_11, './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = $gwx103_XC_11( './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js";define("yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../constant.js"),r=(e=require("../../../adaptor/index.js"))&&e.__esModule?e:{default:e};r.default.Component({properties:{itemList:{type:Array,value:[]},supplyId:{type:Number,value:0}},externalClasses:["custom-class"],data:{observer:null,viewReportedRecord:[],bidForSkuItemClicked:t.LX_CONFIG.SKU_LIST.SKU_CARD_MC_BID},lifetimes:{attached:function(){var e=this;this.data.observer=wx.createIntersectionObserver(this,{observeAll:!0}),this.data.observer.relativeToViewport({bottom:0}).observe(".sku-card-list >>> .report-card-mv",(function(s){var i=s.dataset||{},d=i.index,a=i.skuId;e.data.viewReportedRecord[d]||(r.default.lxModule.view(t.LX_CONFIG.SKU_LIST.SKU_CARD_MV_BID,{index_id:d,item_id:e.properties.supplyId,sku_id:a}),e.data.viewReportedRecord[d]=!0)}))},detached:function(){this.removeReportObserver()}},methods:{onCardClick:function(e){var t=e.detail||{},r=t.skuItem,s=t.supplyId,i=t.index;this.triggerEvent("onCardClick",{skuItem:r,supplyId:s,index:i})},removeReportObserver:function(){this.data.observer&&this.data.observer.disconnect()}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js'});require("yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js");